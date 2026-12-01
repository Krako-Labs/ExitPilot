import test from 'node:test';import assert from 'node:assert/strict';import {assess} from './live.mjs';import {WHSK,USDC,words,rpc} from './hsk-read.mjs';
const f=()=>({q:{from:WHSK,to:USDC,inRaw:'1000000000000000000',outRaw:'1000000'},h:{answer:'100000000',updated:99},u:{answer:'100000000',updated:99},now:100,peak:'125000000'});
test('bounded proposal and no execution',()=>{const r=assess(f());assert.equal(r.action,'EXIT_PROPOSAL');assert.equal(r.execution,'NOT_AUTHORIZED')});
test('rejects stale and low quote',()=>{let x=f();x.h.updated=-5000;assert.equal(assess(x).action,'HOLD');x=f();x.q.outRaw='980000';assert.equal(assess(x).action,'HOLD')});
test('rejects wrong pair or malformed ABI, forbidden RPC',()=>{let x=f();x.q.to=WHSK;assert.equal(assess(x).action,'HOLD');assert.throws(()=>words('0x01',1));assert.throws(()=>rpc('eth_sendRawTransaction'))});

