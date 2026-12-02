import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
const url='https://testnet.hsk.xyz';
const quantity=/^0x(?:0|[1-9a-f][0-9a-f]*)$/;
export function read(method,params=[]){
 if(!['eth_chainId','eth_getBlockByNumber','eth_gasPrice'].includes(method))throw Error('read-only allowlist');
 const o=JSON.parse(execFileSync('/usr/bin/curl',['-fsS','--max-time','10','-H','Content-Type: application/json','--data',JSON.stringify({jsonrpc:'2.0',id:1,method,params}),url],{encoding:'utf8',maxBuffer:1000000}));
 if(o.id!==1||o.error||o.result==null)throw Error('RPC unavailable');return o.result;
}
export function preflight(rpc=read,now=Math.floor(Date.now()/1000)){
 if(rpc('eth_chainId')!=='0x85')throw Error('wrong chain');
 const b=rpc('eth_getBlockByNumber',['latest',false]);
 if(!b||!quantity.test(b.number)||!quantity.test(b.timestamp)||!/^0x[0-9a-f]{64}$/i.test(b.hash))throw Error('invalid block');
 const t=Number(BigInt(b.timestamp));if(!Number.isSafeInteger(now)||!Number.isSafeInteger(t)||t>now+15||now-t>120)throw Error('stale or future block');
 const gas=rpc('eth_gasPrice');if(!quantity.test(gas)||BigInt(gas)<=0n)throw Error('invalid gas');
 return {mode:'TESTNET_PUBLIC_READ_ONLY',chainId:133,block:b.number,blockHash:b.hash,ageSeconds:now-t,gasWei:String(BigInt(gas)),execution:'NOT_EXECUTED',dexRoute:'NOT_VERIFIED'};
}
if(import.meta.url===pathToFileURL(process.argv[1]||'').href)console.log(JSON.stringify(preflight(),null,2));
