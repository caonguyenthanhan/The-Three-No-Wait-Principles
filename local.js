import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { createHandler } from './api/match.js';

const api = createHandler(!(process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL));
const assets = {
  '/': ['index.html', 'text/html; charset=utf-8'],
  '/client.js': ['client.js', 'text/javascript; charset=utf-8'],
  '/fonts/philosopher-bold.woff': ['fonts/philosopher-bold.woff', 'font/woff'],
  '/fonts/cabin-regular.woff': ['fonts/cabin-regular.woff', 'font/woff'],
  '/fonts/cabin-bold.woff': ['fonts/cabin-bold.woff', 'font/woff']
};
createServer(async (req,res) => {
  try {
    if (req.url === '/api/match' && req.method === 'POST') {
      const response = await api(new Request('http://localhost/api/match',{
        method:'POST', body:req, duplex:'half'
      }));
      res.writeHead(response.status,Object.fromEntries(response.headers));
      return res.end(await response.text());
    }
    const asset = assets[req.url];
    if (!asset) return res.writeHead(404).end();
    res.setHeader('Content-Type', asset[1]);
    res.end(await readFile(new URL('./public/'+asset[0],import.meta.url)));
  } catch { res.writeHead(500).end(); }
}).listen(process.env.PORT || 3000);
