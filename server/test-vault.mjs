import { verifyGoogle, handleVault } from './src/vault.js';
const { publicKey, privateKey } = await crypto.subtle.generateKey({ name:'RSASSA-PKCS1-v1_5', modulusLength:2048, publicExponent:new Uint8Array([1,0,1]), hash:'SHA-256' }, true, ['sign','verify']);
const jwk = { ...(await crypto.subtle.exportKey('jwk', publicKey)), kid:'k1', alg:'RS256', use:'sig' };
globalThis.fetch = async () => ({ json: async () => ({ keys:[jwk] }) });
const b64u = b => Buffer.from(b).toString('base64url');
async function tok(body, kid='k1'){ const h=b64u(JSON.stringify({alg:'RS256',kid})), p=b64u(JSON.stringify(body)); const s=await crypto.subtle.sign('RSASSA-PKCS1-v1_5', privateKey, new TextEncoder().encode(h+'.'+p)); return h+'.'+p+'.'+b64u(new Uint8Array(s)); }
const now=Math.floor(Date.now()/1000), good={iss:'https://accounts.google.com',aud:'CID',sub:'1234567890',exp:now+600};
const res=[];
const t=async(name,fn)=>{ try{ await fn(); res.push('ok   '+name);}catch(e){ res.push('FAIL '+name+' '+e.message);} };
await t('token hợp lệ', async()=>{ const b=await verifyGoogle(await tok(good),['CID']); if(b.sub!=='1234567890') throw new Error('sub'); });
for (const [n,b] of [['sai aud',{...good,aud:'X'}],['hết hạn',{...good,exp:now-3600}],['sai iss',{...good,iss:'evil.com'}]])
  await t(n+' bị chặn', async()=>{ let ok=false; try{ await verifyGoogle(await tok(b),['CID']); }catch(e){ ok=true; } if(!ok) throw new Error('lọt'); });
await t('sửa nội dung bị chặn', async()=>{ const x=(await tok(good)).split('.'); x[1]=b64u(JSON.stringify({...good,sub:'999999999'})); let ok=false; try{ await verifyGoogle(x.join('.'),['CID']); }catch(e){ ok=true; } if(!ok) throw new Error('lọt'); });
// luồng đầy đủ qua handleVault với Vault giả trong bộ nhớ
const store=new Map(); const env={ SESSION_KEY:'secret', GOOGLE_CLIENT_IDS:'CID', VAULT:{ idFromName:n=>n, get:n=>({ fetch: async(u,o)=>{ const m=o.method; if(m==='PUT'){ store.set(n,JSON.parse(o.body)); return {json:async()=>({t:1})}; } if(m==='GET') return {json:async()=>({blob:store.get(n)||null})}; store.delete(n); return {json:async()=>({ok:true})}; } }) } };
const R=(m,path,body,auth)=>handleVault(new Request('https://x'+path,{method:m,headers:{Origin:'https://duynh2405.github.io',...(auth?{Authorization:'Bearer '+auth}:{})},body:body?JSON.stringify(body):undefined}),env,path);
await t('đăng nhập → lưu → tải → xóa', async()=>{ const a=await (await R('POST','/auth',{idToken:await tok(good)})).json(); if(!a.token) throw new Error('no token');
  if((await R('PUT','/save',{blob:{v:1,t:1,k:{btkNM:'{}'}}},a.token)).status!==200) throw new Error('put');
  const g=await (await R('GET','/save',null,a.token)).json(); if(g.blob.k.btkNM!=='{}') throw new Error('get');
  await R('DELETE','/save',null,a.token); const g2=await (await R('GET','/save',null,a.token)).json(); if(g2.blob) throw new Error('del'); });
await t('khóa phiên giả bị chặn', async()=>{ const r=await R('GET','/save',null,'eyJzIjoiMTIzNDU2Nzg5MCIsImUiOjk5OTk5OTk5OTk5OTl9.abc'); if(r.status!==401) throw new Error(r.status); });
await t('CORS lạ không được', async()=>{ const r=await handleVault(new Request('https://x/save',{method:'OPTIONS',headers:{Origin:'https://evil.com'}}),env,'/save'); if(r.headers.get('Access-Control-Allow-Origin')==='https://evil.com') throw new Error('mở'); });
console.log(res.join('\n'));
