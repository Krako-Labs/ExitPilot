import test from 'node:test';import assert from 'node:assert/strict';import {preflight,read} from './testnet-preflight.mjs';
const now=1000, b={number:'0x1',timestamp:'0x3e8',hash:'0x'+'a'.repeat(64)};
const fixture=(chain='0x85',block=b,gas='0x1')=>m=>({'eth_chainId':chain,'eth_getBlockByNumber':block,'eth_gasPrice':gas}[m]);
test('testnet preflight is not a DEX trade',()=>{const r=preflight(fixture(),now);assert.equal(r.chainId,133);assert.equal(r.execution,'NOT_EXECUTED');assert.equal(r.dexRoute,'NOT_VERIFIED')});
test('reject mainnet, malformed, stale and future blocks and zero gas',()=>{assert.throws(()=>preflight(fixture('0xb1'),now));for(const timestamp of ['0x03e8','0x1','0x1000'])assert.throws(()=>preflight(fixture('0x85',{...b,timestamp}),now));assert.throws(()=>preflight(fixture('0x85',b,'0x0'),now));assert.throws(()=>read('eth_sendRawTransaction'))});
