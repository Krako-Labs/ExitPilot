import test from 'node:test';import assert from 'node:assert/strict';import {gasScenario} from './native-gas.mjs';
test('native gas arithmetic stays exact and non-executable',()=>{assert.equal(gasScenario('200000','1000000000').budgetWei,'400000000000000');assert.equal(gasScenario('200000','1000000000').execution,'NOT_AUTHORIZED')});
test('invalid and absent gas evidence fails closed',()=>{for(const v of [null,'0','-1','bogus','100000001'])assert.equal(gasScenario(v,1).mode,'GAS_UNKNOWN')});
