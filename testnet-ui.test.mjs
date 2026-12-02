import test from 'node:test';
import assert from 'node:assert/strict';
import {once} from 'node:events';
import {makeServer} from './interactive.mjs';
test('testnet UI executes read-only check and refuses mainnet or execution claims',async()=>{
 let result={chainId:133,mode:'TESTNET_PUBLIC_READ_ONLY',execution:'NOT_EXECUTED',dexRoute:'NOT_VERIFIED',block:'0x1'};
 let calls=0;
 const s=makeServer(async()=>{throw Error('unexpected')},async()=>{calls++;return result});
 s.listen(0,'127.0.0.1');await once(s,'listening');
 const base='http://127.0.0.1:'+s.address().port;
 try{
  assert.match(await(await fetch(base)).text(),/Check testnet/);
  const run=()=>fetch(base+'/testnet-readiness',{method:'POST'});
  assert.equal((await(await run()).json()).execution,'NOT_EXECUTED');
  result={...result,chainId:177};assert.equal((await run()).status,503);
  result={...result,chainId:133,execution:'EXECUTED'};assert.equal((await run()).status,503);
  assert.equal((await fetch(base+'/testnet-readiness')).status,404);
  assert.equal(calls,3);
 }finally{await new Promise(r=>s.close(r));}
});
