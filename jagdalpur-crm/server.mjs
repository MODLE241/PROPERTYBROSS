import http from 'node:http';
import {readFile} from 'node:fs/promises';
const {SUPABASE_URL:url,SUPABASE_ANON_KEY:key,PORT=3000}=process.env;
if(!url || !key) throw Error('Set SUPABASE_URL and SUPABASE_ANON_KEY');
if(new URL(url).protocol!=='https:') throw Error('Invalid Supabase URL');
if(!key.startsWith('sb_publishable_')) { try { if(JSON.parse(Buffer.from(key.split('.')[1],'base64url').toString()).role!=='anon') throw Error(); } catch { throw Error('Use only a publishable or legacy anon key'); } }
const files={'/':['public/index.html','text/html'],'/app.js':['public/app.js','text/javascript'],'/style.css':['public/style.css','text/css'],'/sw.js':['public/sw.js','text/javascript'],'/supabase.js':['node_modules/@supabase/supabase-js/dist/umd/supabase.js','text/javascript']};
http.createServer(async(req,res)=>{
 res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','no-referrer');res.setHeader('X-Frame-Options','DENY');
 res.setHeader('Content-Security-Policy',"default-src 'self'; script-src 'self'; style-src 'self'; connect-src 'self' "+new URL(url).origin+" "+new URL(url).origin.replace('https:','wss:')+"; img-src 'self' https: blob:; frame-src https:; object-src 'none'; base-uri 'none'; form-action 'self'");
 if(req.method!=='GET'){res.writeHead(405).end();return}
 const pathname=new URL(req.url,'http://localhost').pathname;
 if(pathname==='/health'){res.writeHead(200).end('ok');return}
 if(pathname==='/config'){res.setHeader('Cache-Control','no-store');res.writeHead(200,{'Content-Type':'application/json'}).end(JSON.stringify({url,key}));return}
 const f=Object.hasOwn(files,pathname)?files[pathname]:null;if(!f){res.writeHead(404).end();return}
 try{res.writeHead(200,{'Content-Type':f[1]+'; charset=utf-8','Cache-Control':'no-cache'});res.end(await readFile(new URL(f[0],import.meta.url)))}catch{res.end()}
}).listen(PORT,'0.0.0.0');
