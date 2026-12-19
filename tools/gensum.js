const fs=require('fs');const pre=process.argv[2];const L=[];
fs.readdirSync('sim').filter(f=>f.startsWith(pre)&&f.endsWith('.jsonl')).forEach(f=>fs.readFileSync('sim/'+f,'utf8').trim().split('\n').filter(Boolean).forEach(l=>L.push(JSON.parse(l))));
const quick=L.filter(g=>g.why==='king-captured'&&g.plies<=2).length;
const G=L.filter(g=>!(g.why==='king-captured'&&g.plies<=2));
const S={};const add=(id,sc,used)=>{S[id]=S[id]||{n:0,s:0,u:0};S[id].n++;S[id].s+=sc;S[id].u+=used?1:0;};
let red=0,draw=0;
G.forEach(g=>{const r=g.w===0?1:g.w===1?0:.5;red+=r;if(g.w===null)draw++;add(g.rg,r,g.used[0]);add(g.bg,1-r,g.used[1]);});
console.log('ván:',L.length,'| loại vì ăn Tướng nước 1-2:',quick,'| Đỏ',(red/G.length*100).toFixed(1)+'%','| hòa',(draw/G.length*100).toFixed(1)+'%');
Object.entries(S).sort((a,b)=>b[1].s/b[1].n-a[1].s/a[1].n).forEach(([k,v])=>console.log(k.padEnd(10),(v.s/v.n*100).toFixed(1)+'%','n='+v.n,'dùng chiêu',(v.u/v.n*100).toFixed(0)+'%'));
