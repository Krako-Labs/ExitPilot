import test from 'node:test';import assert from 'node:assert/strict';import {exitGasScreen as f} from './exit-gas-screen.mjs';
const p={symbol:'USDT',sizeCheck:'WITHIN_BOUND',oneRaw:'80000',tenRaw:'800000',gasScenario:{mode:'2X_QUOTER_SCENARIO_NOT_TRANSACTION_ESTIMATE',budgetWei:'100000000000000000'}};
test('gas cost can consume a meaningful fraction of exit quote',()=>{const r=f(p,99);assert.equal(r.gasBps,'100');assert.equal(r.screen,'HOLD_GAS_PROXY');assert.equal(r.action,'HOLD')});
test('missing, wrong stablecoin and unsafe amount cannot pass',()=>{for(const q of [{...p,symbol:'USDC'},{...p,tenRaw:'0'},{...p,gasScenario:null}])assert.equal(f(q).mode,'GAS_PROXY_UNAVAILABLE')});
test('passing proxy still cannot trade',()=>{assert.equal(f(p).screen,'WITHIN_PROXY_BOUND');assert.equal(f(p).execution,'NOT_AUTHORIZED')});
