import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { createHandler } from './api/match.js';

const api = createHandler(!(process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL));
const assets = { '/':'index.html', '/client.js':'client.js' };
createServer(async (req,res) => {
  try {
    if (req.url === '/api/match' && req.method === 'POST') {
      const response = await api(new Request('http://localhost/api/match',{
        method:'POST', body:req, duplex:'half'
      }));
      res.writeHead(response.status,Object.fromEntries(response.headers));
      return res.end(await response.text());
    }
    if (!assets[req.url]) return res.writeHead(404).end();
    res.setHeader('Content-Type',req.url === '/' ? 'text/html; charset=utf-8' : 'text/javascript; charset=utf-8');
    res.end(await readFile(new URL('./public/'+assets[req.url],import.meta.url)));
  } catch { res.writeHead(500).end(); }
}).listen(process.env.PORT || 3000);
