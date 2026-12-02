import test from 'node:test';import assert from 'node:assert/strict';import {probe,read,codeSize,abiWords} from './sponsor-chain-check.mjs';
const b={number:'0x1',timestamp:'0x'+Math.floor(Date.now()/1000).toString(16),hash:'0x'+'a'.repeat(64)};
const word=v=>BigInt(v).toString(16).padStart(64,'0');
test('write methods and malformed evidence blocked',()=>{assert.throws(()=>read('eth_sendRawTransaction'));assert.throws(()=>codeSize('0x1'));assert.throws(()=>abiWords('0x',1));assert.throws(()=>probe(()=> '0xb1'),/wrong chain/)});
import {contracts} from './sponsor-chain-check.mjs';
function fixture(m,p){if(m==='eth_chainId')return '0x85';if(m==='eth_getBlockByNumber')return b;if(m==='eth_getCode')return '0x6001';if(m==='eth_call'){const {to,data}=p[0];if(data==='0x313ce567')return '0x'+word(to===contracts.USDCe?6:18);if(data.startsWith('0x1698ee82'))return '0x'+word(0);throw Error('unexpected call')}throw Error('unexpected RPC')}
test('absence of pools never becomes executable route',()=>{const r=probe(fixture);assert.equal(r.execution,'NOT_EXECUTED');assert.equal(r.rows.length,8);assert.ok(r.rows.every(x=>x.status==='NO_POOL'))});
test('missing contract or inconsistent block rejected',()=>{assert.throws(()=>probe((m,p)=>m==='eth_getCode'?'0x':fixture(m,p)),/missing contract/);assert.throws(()=>probe((m,p)=>m==='eth_getBlockByNumber'&&p[0]!=='latest'?{...b,hash:'0x'+'b'.repeat(64)}:fixture(m,p)),/block changed/)});
