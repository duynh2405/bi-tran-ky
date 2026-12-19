// AI tự đấu theo cặp: node tools/marshstat.js [số cặp] [seed đầu] [số luồng]
'use strict';
const { Worker, isMainThread, parentPort, workerData } = require('node:worker_threads');
const { availableParallelism } = require('node:os');
const E = require('../engine.js');
const SU = require('../setup.js');
const AI = require('../ai.js');

const DEPTH = 2;
const MAX_PLIES = 360;

function play(terrain, teams, gens, traps, seed) {
  const game = new E.Game(SU.buildState(teams[0], teams[1], terrain, gens, traps));
  const rng = SU.rng(seed ^ 0x875ac);
  const opts = { depth: DEPTH, ms: 1e9, seen: game.keys };
  let end = E.status(game.state);
  let count = 0, rook = 0, cannon = 0;
  while (!end?.over && game.state.n < MAX_PLIES) {
    const state = game.state;
    const move = AI.chooseMove(state, 'medium', rng, opts);
    if (!move) throw new Error('AI không trả nước ở seed ' + seed);
    if (state.terr[move.to] === 'marsh' && move.skill !== 'swap') {
      const piece = E.typeOf(state.b[move.from]);
      if (piece === 'R') { count++; rook++; }
      if (piece === 'C') { count++; cannon++; }
    }
    end = game.play(move);
  }
  return { reason: end?.reason || 'cap', winner: end?.winner, plies: game.state.n, count, rook, cannon };
}

function pair(seed) {
  const baseline = SU.generateMap(seed), trial = SU.generateMarshTrial(seed);
  const rng = SU.rng(seed);
  const ids = SU.GENERALS.map(g => g.id);
  const k = (seed - 1) % (ids.length ** 2);
  const gens = [ids[k % ids.length], ids[Math.floor(k / ids.length)]];
  const teams = gens.map((gen, side) => AI.chooseSetup(side, 'medium', rng, gen));
  const traps = gens.map((_, side) => SU.randomTrap(side, rng, baseline));
  return {
    seed,
    replaced: baseline[trial.findIndex(tile => tile.type === 'marsh')].type,
    base: play(baseline, teams, gens, traps, seed),
    trial: play(trial, teams, gens, traps, seed)
  };
}

function summary(rows) {
  function stats(key) {
    const games = rows.map(row => row[key]);
    const reasons = {};
    games.forEach(game => { reasons[game.reason] = (reasons[game.reason] || 0) + 1; });
    return {
      games: games.length, draws: games.filter(g => g.winner === null).length, reasons,
      used: games.filter(g => g.count > 0).length, multiple: games.filter(g => g.count > 1).length,
      moves: games.reduce((n, g) => n + g.count, 0)
    };
  }
  const settled = rows.filter(row => row.base.reason !== 'cap' && row.trial.reason !== 'cap');
  return {
    depth: DEPTH, maxPlies: MAX_PLIES,
    base: stats('base'), trial: stats('trial'),
    bothFinished: settled.length,
    onlyBaseDraw: settled.filter(row => row.base.winner === null && row.trial.winner !== null).length,
    onlyTrialDraw: settled.filter(row => row.trial.winner === null && row.base.winner !== null).length,
    byReplaced: ['spring', 'fort', 'gate'].map(type => {
      const pairs = rows.filter(row => row.replaced === type);
      return { type, pairs: pairs.length, baseDraw: pairs.filter(row => row.base.winner === null).length,
        trialDraw: pairs.filter(row => row.trial.winner === null).length, used: pairs.filter(row => row.trial.count > 0).length };
    })
  };
}

if (isMainThread) {
  const [total = 144, start = 7201, concurrency = Math.min(8, availableParallelism())] =
    process.argv.slice(2).map(Number);
  if (![total, start, concurrency].every(n => Number.isSafeInteger(n) && n > 0)) {
    throw new Error('Dùng: node tools/marshstat.js [số cặp] [seed đầu] [số luồng]');
  }
  const rows = [];
  const jobs = Math.min(total, concurrency);
  for (let i = 0; i < jobs; i++) {
    const worker = new Worker(__filename, { workerData: { start: start + i, end: start + total, stride: jobs } });
    worker.on('message', row => {
      rows.push(row);
      console.log(JSON.stringify(row));
      if (rows.length === total) console.log('Kết quả ' + JSON.stringify(summary(rows)));
    });
  }
} else {
  for (let seed = workerData.start; seed < workerData.end; seed += workerData.stride) {
    parentPort.postMessage(pair(seed));
  }
}
