import {test} from 'node:test';import assert from 'node:assert/strict';import {evaluate,fixture} from './workflow.mjs';
test('bounded quote-bound proposal, never executes',()=>{const r=evaluate(fixture());assert.equal(r.action,'SELL_PROPOSAL');assert.equal(r.size,4);assert.equal(r.execution,'NOT_AUTHORIZED')});
test('stale reference and stale quote independently block',()=>{for(const k of ['reference','quote']){const x=fixture();x[k].at=90;assert.equal(evaluate(x).reason,'stale')}});
test('disagreement and impersonated source block',()=>{const x=fixture();x.reference.price=70;assert.equal(evaluate(x).reason,'source-disagreement');x.reference.source='feed-a';assert.equal(evaluate(x).reason,'binding')});
test('wrong route, size, or token block',()=>{for(const [k,v] of [['router','wrong'],['units',5],['to','RISK']]){const x=fixture();x.quote[k]=v;assert.equal(evaluate(x).action,'HOLD')}});
test('minimum output and total price impact enforced',()=>{const x=fixture();x.quote.expectedOut=318;x.quote.minOut=317;assert.equal(evaluate(x).action,'SELL_PROPOSAL');x.quote.minOut=316;assert.equal(evaluate(x).reason,'total-price-impact');x.quote.minOut=1;assert.equal(evaluate(x).action,'HOLD')});
test('same-input fixed-stop baseline comparison (synthetic)',()=>{const rows=[];for(const kind of ['healthy','stale','disagreement','wrong-size','expensive','no-trigger']){const x=fixture();if(kind==='stale')x.reference.at=90;if(kind==='disagreement')x.reference.price=70;if(kind==='wrong-size')x.quote.units=5;if(kind==='expensive')x.quote.minOut=300;if(kind==='no-trigger'){x.position.peak=83};const fixed=(x.position.peak-x.primary.price)*10000/x.position.peak>=x.policy.drawdownBps;rows.push({kind,fixedStopProposal:fixed,guarded:evaluate(x).action})} console.log(JSON.stringify(rows));assert.equal(rows.filter(r=>r.fixedStopProposal).length,5);assert.equal(rows.filter(r=>r.guarded==='SELL_PROPOSAL').length,1)});

test('missing or invalid shared route identities cannot satisfy binding',()=>{
 for(const field of ['chain','router']){
  const x=fixture();delete x.policy[field];delete x.quote[field];
  assert.equal(evaluate(x).reason,'binding',`missing ${field}`);
 }
 for(const chain of [null,0,-1,1.5,'133']){
  const x=fixture();x.policy.chain=chain;x.quote.chain=chain;
  assert.equal(evaluate(x).reason,'binding',`invalid chain ${chain}`);
 }
 for(const router of [null,'','   ',133]){
  const x=fixture();x.policy.router=router;x.quote.router=router;
  assert.equal(evaluate(x).reason,'binding',`invalid router ${router}`);
 }
});
