import {test} from 'node:test';import assert from 'node:assert/strict';import {decide} from './core.mjs';
const x={price:80,peak:100,now:100,observedAt:98,position:10,liquidity:1000,slippageBps:20},p={maxAge:5,drawdownBps:1000,maxSell:4,maxSlippageBps:50,minLiquidity:500};
test('risk exit is bounded',()=>assert.equal(decide(x,p).size,4));
test('stale and future evidence blocked',()=>{for(const observedAt of [90,101])assert.equal(decide({...x,observedAt},p).action,'HOLD')});
test('thin liquidity or excess slippage blocked',()=>{assert.equal(decide({...x,liquidity:100},p).action,'HOLD');assert.equal(decide({...x,slippageBps:51},p).action,'HOLD')});
test('below drawdown threshold stays put',()=>assert.equal(decide({...x,price:95},p).reason,'threshold'));
test('invalid / empty position blocked',()=>{assert.equal(decide({...x,price:NaN},p).action,'HOLD');assert.equal(decide({...x,position:0},p).action,'HOLD')});
