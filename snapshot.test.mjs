import test from 'node:test';import assert from 'node:assert/strict';import {assessSnapshot} from './snapshot.mjs';import {WHSK,USDC,HSK_FEED,USDC_FEED} from './hsk-read.mjs';
const f=()=>{const block={number:'0x1',timestamp:'0x64',hash:'0x'+'a'.repeat(64)};return {block,referenceBlock:{...block},now:101,requestedRaw:'1000000000000000000',maxSellRaw:'1000000000000000000',q:{block:block.number,from:WHSK,to:USDC,inRaw:'1000000000000000000',outRaw:'1000000'},h:{feed:HSK_FEED,decimals:8,answer:'100000000',updated:99},u:{feed:USDC_FEED,decimals:8,answer:'100000000',updated:99},peak:'125000000'}};
test('one bound snapshot can propose; never executes',()=>assert.equal(assessSnapshot(f()).action,'EXIT_PROPOSAL'));
test('same valid price but wrong block, stale block, wrong feed or excess size fail closed',()=>{for(const change of [x=>x.referenceBlock.hash='0x'+'b'.repeat(64),x=>x.now=221,x=>x.h.feed=USDC_FEED,x=>x.q.block='0x2',x=>x.maxSellRaw='1',x=>x.h.updated=101]){const x=f();change(x);assert.equal(assessSnapshot(x).action,'HOLD')}});

test('snapshot requires explicit canonical block identity even when all copies match',()=>{
 for(const number of [undefined,null,1,'','1','0x','0x01','0X1']){
  const x=f();x.block.number=number;x.referenceBlock.number=number;x.q.block=number;
  const r=assessSnapshot(x);assert.equal(r.action,'HOLD');assert.equal(r.reason,'invalid-block');assert.equal(r.execution,'NOT_AUTHORIZED');
 }
 for(const timestamp of [undefined,null,100,'100','0x064']){
  const x=f();x.block.timestamp=timestamp;x.referenceBlock.timestamp=timestamp;
  const r=assessSnapshot(x);assert.equal(r.action,'HOLD');assert.equal(r.reason,'invalid-block');
 }
});
