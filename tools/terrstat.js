// Đo địa hình được dùng thật bao nhiêu: node sim/terrstat.js <số ván> <seed đầu>
const E=require('../engine.js'),SU=require('../setup.js'),AI=require('../ai.js');
const games=+process.argv[2]||20, seed0=+process.argv[3]||1;
function between(b,a,c){const dr=Math.sign(((c/9)|0)-((a/9)|0)),dc=Math.sign(c%9-a%9);let n=0,r=((a/9)|0)+dr,k=a%9+dc;while(r*9+k!==c){if(b[r*9+k]!=='.')n++;r+=dr;k+=dc;}return n;}
for(let i=0;i<games;i++){
  const seed=seed0+i, rnd=SU.rng(seed*31+7);
  const terr=SU.generateMap(seed), types=[...new Set(terr.map(t=>t.type))];
  const g=new E.Game(SU.buildState(SU.randomSetup(0,rnd),SU.randomSetup(1,rnd),terr));
  const ev={occ:{mountain:[0,0],bridge:[0,0],tomb:[0,0],spring:[0,0]}, cap2:[0,0], leap:[0,0], spring:[0,0], stone:[0,0], tombArm:[0,0], plies:0};
  let res=null,n=0;
  while(!res&&n<160){
    const st=g.state, side=st.turn;
    // chiếm ô: quân của bên đứng trên ô địa hình (trừ Tướng)
    for(let k=0;k<90;k++){const t=st.terr[k];if(!t||!E.isPiece(st.b[k]))continue;const tt=t==='tombArmed'?'tomb':t;ev.occ[tt][E.sideOf(st.b[k])]++;}
    const m=AI.chooseMove(st,'medium',rnd,{depth:2,ms:4000}); if(!m)break;
    const p=st.b[m.from], ty=E.typeOf(p);
    if(ty==='C'&&E.isPiece(st.b[m.to])&&between(st.b,m.from,m.to)===2) ev.cap2[side]++;
    if(ty==='H'&&st.terr[m.from]==='bridge'){const dr=((m.to/9)|0)-((m.from/9)|0),dc=m.to%9-m.from%9;const leg=Math.abs(dr)===2?m.from+Math.sign(dr)*9:m.from+Math.sign(dc);if(st.b[leg]!=='.')ev.leap[side]++;}
    const armedBefore=st.terr.filter(t=>t==='tombArmed').length;
    res=g.play(m); n++;
    const ns=g.state;
    if(ns.bonus&&!st.bonus) ev.spring[side]++;
    if(ns.terr.filter(t=>t==='tombArmed').length>armedBefore) ev.tombArm[side]++;
    if(ns.b.filter(x=>x==='X').length>st.b.filter(x=>x==='X').length) ev.stone[side]++;
  }
  if(!res){const e=AI.evaluate(g.state,0);res={winner:Math.abs(e)<60?null:(e>0?0:1),reason:'cap'};}
  ev.plies=n;
  console.log(JSON.stringify({seed,types,w:res.winner,why:res.reason,ev}));
}
