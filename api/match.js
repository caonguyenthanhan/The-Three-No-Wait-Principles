import { transact } from '../game.js';

const key = 'tam-bat-hau:v1';
const compareAndSet = `
local current = redis.call('GET', KEYS[1]) or ''
if current ~= ARGV[1] then return 0 end
redis.call('SET', KEYS[1], ARGV[2], 'EX', 900)
return 1
`;

async function redis(command) {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (!url || !token) throw new Error('Storage not configured');
  const response = await fetch(url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(command),
    signal: AbortSignal.timeout(4000)
  });
  if (!response.ok) throw new Error('Storage unavailable');
  const result = await response.json();
  if (result.error) throw new Error('Storage command failed');
  return result.result;
}

export function createHandler(memory = false) {
  let localRooms = [];
  return async request => {
    const reply = (body,status = 200) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
    if (request.method !== 'POST') return reply({},405);
    let data;
    try { data = JSON.parse((await request.text()).slice(0,2000)); }
    catch { return reply({},400); }
    if (typeof data?.token !== 'string' || !/^[0-9a-f-]{36}$/i.test(data.token)) return reply({},400);
    try {
      for (let attempt = 0; attempt < 8; attempt++) {
        const raw = memory ? null : await redis(['GET',key]);
        const result = transact(memory ? localRooms : JSON.parse(raw || '[]'),data);
        if (result.status) return reply({},result.status);
        if (memory) localRooms = result.rooms;
        else if (data.action !== 'poll' && !await redis(['EVAL',compareAndSet,1,key,raw || '',JSON.stringify(result.rooms)])) continue;
        return reply(result.view);
      }
      return reply({},503);
    } catch {
      return reply({},503);
    }
  };
}
export default { fetch: createHandler() };
