import 'dotenv/config';
import express from 'express';
import crypto from 'node:crypto';
import { createClient } from '@supabase/supabase-js';

const app = express();
app.use(express.json({ limit: '32kb' }));
app.use((req, res, next) => {
  const origin = process.env.ALLOWED_ORIGIN || '*';
  res.setHeader('Access-Control-Allow-Origin', origin);
  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

const { MAX_BOT_TOKEN, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } = process.env;
const supabase = SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY
  ? createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } })
  : null;

const ANSWERS = ['МОРОЗ','ШАРФ','ЧАСЫ','ВОКЗАЛ','СМОТРИТЕЛЬ','БИЛЕТ','ПОЕЗД','ПЕРРОН','ЧЕМОДАН','ФОНАРЬ','СЛЕД','ПЕРЧАТКИ','КОНВЕРТ','МАРКА','ПОЧТА','ЕЛКА','ЗВЕЗДА','КЛЮЧ','ЧЕРДАК','ДОЧЬ'];
const norm = value => String(value || '').trim().toLocaleUpperCase('ru-RU').replace(/Ё/g, 'Е').replace(/[^А-Я]/g, '');

function logDbError(context, error) {
  console.error(`[Supabase:${context}]`, {
    message: error?.message,
    code: error?.code,
    details: error?.details,
    hint: error?.hint,
    status: error?.status
  });
}

function verifyMaxInitData(raw, token) {
  if (typeof raw !== 'string' || !raw || !token) throw new Error('MAX_INIT_DATA_REQUIRED');
  const params = new URLSearchParams(raw);
  const entries = [...params.entries()];
  const keys = entries.map(([key]) => key);
  if (new Set(keys).size !== keys.length) throw new Error('DUPLICATE_INIT_DATA_KEY');
  const hashes = params.getAll('hash');
  if (hashes.length !== 1) throw new Error('INVALID_HASH');
  const receivedHash = hashes[0];
  params.delete('hash');
  const authDate = Number(params.get('auth_date'));
  const now = Math.floor(Date.now() / 1000);
  if (!Number.isFinite(authDate) || authDate > now + 60 || now - authDate > 3600) throw new Error('MAX_AUTH_DATA_EXPIRED');
  const checkString = [...params.entries()]
    .map(([key, value]) => `${key}=${value}`)
    .sort()
    .join('\n');
  const secret = crypto.createHmac('sha256', 'WebAppData').update(token).digest();
  const expected = crypto.createHmac('sha256', secret).update(checkString).digest('hex');
  const a = Buffer.from(expected, 'hex');
  const b = Buffer.from(receivedHash, 'hex');
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) throw new Error('INVALID_MAX_SIGNATURE');
  let user;
  try { user = JSON.parse(params.get('user') || 'null'); } catch { throw new Error('INVALID_MAX_USER'); }
  if (!user?.id) throw new Error('MAX_USER_MISSING');
  return {
    userId: String(user.id),
    nickname: String(user.username || [user.first_name, user.last_name].filter(Boolean).join(' ') || `Игрок ${user.id}`).slice(0, 64)
  };
}

const requireDb = (_req, res, next) => supabase ? next() : res.status(503).json({ error: 'SUPABASE_NOT_CONFIGURED' });
const requireAuth = (req, res, next) => {
  try {
    req.player = verifyMaxInitData(req.body?.initData, MAX_BOT_TOKEN);
    next();
  } catch (error) {
    res.status(401).json({ error: error.message });
  }
};

app.get('/api/leaderboard', requireDb, async (_req, res) => {
  const { data, error } = await supabase
    .from('winter_scores')
    .select('nickname,elapsed_ms,completed_at')
    .eq('platform', 'max')
    .order('elapsed_ms', { ascending: true })
    .order('completed_at', { ascending: true })
    .limit(10);
  if (error) {
    logDbError('leaderboard', error);
    return res.status(500).json({ error: 'LEADERBOARD_READ_FAILED' });
  }
  res.json({ items: data || [] });
});

app.get('/api/stats', requireDb, async (_req, res) => {
  const { data, error } = await supabase
    .from('winter_game_stats')
    .select('platform,total_launches,unique_players,completed_sessions,average_elapsed_ms')
    .eq('platform', 'max')
    .maybeSingle();
  if (error) {
    logDbError('stats', error);
    return res.status(500).json({ error: 'STATS_READ_FAILED' });
  }
  res.json({
    totalLaunches: Number(data?.total_launches || 0),
    uniquePlayers: Number(data?.unique_players || 0),
    completedSessions: Number(data?.completed_sessions || 0),
    averageElapsedMs: Number(data?.average_elapsed_ms || 0)
  });
});

app.post('/api/start', requireDb, requireAuth, async (req, res) => {
  const { data, error } = await supabase
    .from('winter_game_sessions')
    .insert({
      platform: 'max',
      platform_user_id: req.player.userId,
      nickname: req.player.nickname,
      answers_count: 0,
      status: 'in_progress'
    })
    .select('id')
    .single();
  if (error) {
    logDbError('start', error);
    return res.status(500).json({ error: 'SESSION_CREATE_FAILED' });
  }
  res.json({ sessionId: data.id });
});

app.post('/api/answer', requireDb, requireAuth, async (req, res) => {
  const { sessionId, questionIndex, answer } = req.body || {};
  if (!sessionId || !Number.isInteger(questionIndex) || questionIndex < 0 || questionIndex >= 20) {
    return res.status(400).json({ error: 'INVALID_ANSWER_REQUEST' });
  }
  const { data: session, error } = await supabase
    .from('winter_game_sessions')
    .select('id,platform_user_id,answers_count,status')
    .eq('id', sessionId)
    .eq('platform', 'max')
    .eq('platform_user_id', req.player.userId)
    .maybeSingle();
  if (error) logDbError('answer_read', error);
  if (error || !session) return res.status(404).json({ error: 'SESSION_NOT_FOUND' });
  if (session.status !== 'in_progress') return res.status(409).json({ error: 'SESSION_COMPLETED' });
  if (questionIndex !== session.answers_count || norm(answer) !== ANSWERS[questionIndex]) {
    return res.status(400).json({ error: 'ANSWER_NOT_ACCEPTED' });
  }
  const { data: updated, error: updateError } = await supabase
    .from('winter_game_sessions')
    .update({ answers_count: session.answers_count + 1 })
    .eq('id', sessionId)
    .eq('answers_count', session.answers_count)
    .eq('status', 'in_progress')
    .select('answers_count')
    .maybeSingle();
  if (updateError) logDbError('answer_update', updateError);
  if (updateError) return res.status(500).json({ error: 'ANSWER_SAVE_FAILED' });
  if (!updated) return res.status(409).json({ error: 'ANSWER_ALREADY_RECORDED' });
  res.json({ accepted: true, answersCount: updated.answers_count });
});

app.post('/api/finish', requireDb, requireAuth, async (req, res) => {
  const { sessionId } = req.body || {};
  if (!sessionId) return res.status(400).json({ error: 'SESSION_ID_REQUIRED' });
  const { data: session, error } = await supabase
    .from('winter_game_sessions')
    .select('id,platform_user_id,answers_count,started_at,status')
    .eq('id', sessionId)
    .eq('platform', 'max')
    .eq('platform_user_id', req.player.userId)
    .maybeSingle();
  if (error) logDbError('finish_read', error);
  if (error || !session) return res.status(404).json({ error: 'SESSION_NOT_FOUND' });
  if (session.answers_count !== 20) return res.status(400).json({ error: 'GAME_NOT_COMPLETED' });
  if (session.status !== 'in_progress') return res.status(409).json({ error: 'SESSION_COMPLETED' });

  const completedAt = new Date();
  const elapsedMs = Math.max(1000, completedAt.getTime() - new Date(session.started_at).getTime());
  const { data: finished, error: finishError } = await supabase
    .from('winter_game_sessions')
    .update({ status: 'completed', completed_at: completedAt.toISOString(), elapsed_ms: elapsedMs })
    .eq('id', sessionId)
    .eq('status', 'in_progress')
    .select('id')
    .maybeSingle();
  if (finishError) logDbError('finish_update', finishError);
  if (finishError) return res.status(500).json({ error: 'SESSION_FINISH_FAILED' });
  if (!finished) return res.status(409).json({ error: 'SESSION_ALREADY_FINISHED' });

  const { data: previous, error: previousError } = await supabase
    .from('winter_scores')
    .select('elapsed_ms')
    .eq('platform', 'max')
    .eq('platform_user_id', req.player.userId)
    .maybeSingle();
  if (previousError) logDbError('score_lookup', previousError);
  if (previousError) return res.status(500).json({ error: 'SCORE_LOOKUP_FAILED' });

  let savedBest = false;
  if (!previous || elapsedMs < Number(previous.elapsed_ms)) {
    const { error: scoreError } = await supabase
      .from('winter_scores')
      .upsert({
        platform: 'max',
        platform_user_id: req.player.userId,
        nickname: req.player.nickname,
        elapsed_ms: elapsedMs,
        completed_at: completedAt.toISOString(),
        updated_at: completedAt.toISOString()
      }, { onConflict: 'platform,platform_user_id' });
    if (scoreError) logDbError('score_save', scoreError);
    if (scoreError) return res.status(500).json({ error: 'SCORE_SAVE_FAILED' });
    savedBest = true;
  }

  const { data: rows, error: rankError } = await supabase
    .from('winter_scores')
    .select('platform_user_id,elapsed_ms,completed_at')
    .eq('platform', 'max')
    .order('elapsed_ms', { ascending: true })
    .order('completed_at', { ascending: true });
  if (rankError) logDbError('rank_lookup', rankError);
  if (rankError) return res.status(500).json({ error: 'RANK_LOOKUP_FAILED' });
  const rank = (rows || []).findIndex(row => row.platform_user_id === req.player.userId) + 1;
  res.json({ saved: true, savedBest, durationMs: elapsedMs, rank: rank || null });
});

app.get('/health', (_req, res) => res.json({ ok: true }));
app.listen(Number(process.env.PORT || 3000), () => console.log('Winter Detective API ready'));
