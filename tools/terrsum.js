const fs=require('fs');const L=[];
const pre=process.argv[2]||'terr_';
fs.readdirSync('sim').filter(f=>f.startsWith(pre)&&f.endsWith('.jsonl')).forEach(f=>fs.readFileSync('sim/'+f,'utf8').trim().split('\n').filter(Boolean).forEach(l=>L.push(JSON.parse(l))));
const G=L.filter(g=>!(g.why==='king-captured'&&g.ev.plies<=2));
const key={mountain:'cap2',bridge:'leap',tomb:'stone',spring:'spring',fort:'fortSave',gate:'gateJump',marsh:'marsh',trap:'trap'};
const nm={mountain:'Cao Sơn (Pháo ăn qua 2 ngòi)',bridge:'Cầu (Mã nhảy qua chân bị cản)',tomb:'Cổ Mộ (hóa Khối Đá)',spring:'Linh Tuyền (nước thưởng)',
  fort:'Thành Lũy (lượt cứu quân khỏi Xe/Pháo)',gate:'Truyền Tống (lần nhảy cổng)',marsh:'Bãi Lầy (lần Xe/Pháo đi vào)',trap:'Phục Địa (bẫy sập)'};
G.forEach(g=>{ if(g.ev.trap && !g.types.includes('trap')) g.types.push('trap'); g.ev.occ.trap=g.ev.occ.trap||[0,0]; });
let rw=0; G.forEach(g=>{rw+=g.w===0?1:g.w===1?0:.5;}); console.log('Đỏ thắng',(rw/G.length*100).toFixed(1)+'%','· hòa',(G.filter(g=>g.w===null).length/G.length*100).toFixed(1)+'%');
console.log('ván dùng được:',G.length,'/',L.length,'· số nước TB',(G.reduce((a,g)=>a+g.ev.plies,0)/G.length).toFixed(0));
for(const t of Object.keys(key)){
  const H=G.filter(g=>g.types.includes(t)); if(!H.length) continue;
  let used=0,tot=0,occ=0,plies=0,lead=0,leadWin=0,arm=0;
  H.forEach(g=>{const e=g.ev[key[t]];const s=e[0]+e[1];tot+=s;if(s>0)used++;occ+=g.ev.occ[t][0]+g.ev.occ[t][1];plies+=g.ev.plies;
    if(t==='tomb'){arm+=g.ev.tombArm[0]+g.ev.tombArm[1];}
    if(e[0]!==e[1]&&g.w!==null){lead++;const more=e[0]>e[1]?0:1;if(g.w===more)leadWin++;}});
  console.log('\n'+nm[t]+': có trong',H.length,'ván');
  console.log('  ván có kích hoạt ≥1 lần:',(used/H.length*100).toFixed(0)+'%','· TB',(tot/H.length).toFixed(2),'lần/ván'+(t==='tomb'?' · có quân bị ăn trên mộ TB '+(arm/H.length).toFixed(2):''));
  console.log('  quân đứng trên ô: TB',(occ/plies).toFixed(2),'quân mỗi nước (tối đa 2 ô)');
  console.log('  bên kích hoạt nhiều hơn thắng:',lead?(leadWin/lead*100).toFixed(0)+'% ('+lead+' ván)':'-');
}
