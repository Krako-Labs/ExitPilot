import test from 'node:test';import assert from 'node:assert/strict';import {assess,check} from './quote-block-check.mjs';
const now=1700000000,a={hash:'0x'+'a'.repeat(64),number:'0xa',timestamp:'0x'+(now-10).toString(16)};
test('matched recent block never authorizes trade',()=>{assert.deepEqual(assess(a,a,now),{status:'MATCHED_RECENT_BLOCK',ageSeconds:10,execution:'NOT_AUTHORIZED'})});
test('mismatch, future, stale, malformed and RPC failure hold',()=>{for(const b of [{...a,hash:'0x'+'b'.repeat(64)},{...a,number:'0xb'},null])assert.equal(assess(a,b,now).status,'HOLD_BLOCK_UNVERIFIED');assert.equal(assess(a,a,now+121).status,'HOLD_BLOCK_UNVERIFIED');assert.equal(assess(a,a,now-11).status,'HOLD_BLOCK_UNVERIFIED');assert.equal(check(a.number,a.hash,()=>{throw Error()}).status,'HOLD_BLOCK_UNVERIFIED')});

test('non-canonical or non-string timestamps never validate',()=>{for(const timestamp of [now-10,String(now-10),'0x0'+(now-10).toString(16),'0x','0X'+(now-10).toString(16)]){const b={...a,timestamp};assert.equal(assess(b,b,now).status,'HOLD_BLOCK_UNVERIFIED')}});
