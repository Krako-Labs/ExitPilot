import {rpc} from './hsk-read.mjs';
export function assess(primary,secondary,now=Math.floor(Date.now()/1000)){
 try{if(!primary||!secondary||!/^0x[0-9a-f]{64}$/i.test(primary.hash)||!/^0x[0-9a-f]+$/i.test(primary.number)||primary.hash!==secondary.hash||primary.number!==secondary.number||primary.timestamp!==secondary.timestamp)throw Error('mismatch');
 if(typeof primary.timestamp!=='string'||!/^0x(?:0|[1-9a-f][0-9a-f]*)$/.test(primary.timestamp))throw Error('invalid timestamp');
 const t=Number(BigInt(primary.timestamp));if(!Number.isSafeInteger(now)||!Number.isSafeInteger(t)||t>now||now-t>120)throw Error('stale');
 return {status:'MATCHED_RECENT_BLOCK',ageSeconds:now-t,execution:'NOT_AUTHORIZED'};
 }catch{return {status:'HOLD_BLOCK_UNVERIFIED',execution:'NOT_AUTHORIZED'}}
}
export function check(number,hash,read=rpc){
 try{if(read('eth_chainId')!=='0xb1'||read('eth_chainId',[],'https://hashkey.drpc.org')!=='0xb1')throw Error('chain');
 const a=read('eth_getBlockByNumber',[number,false]),b=read('eth_getBlockByNumber',[number,false],'https://hashkey.drpc.org');
 if(a.hash!==hash||a.number!==number)throw Error('quote binding');
 return assess(a,b);
 }catch{return {status:'HOLD_BLOCK_UNVERIFIED',execution:'NOT_AUTHORIZED'}}
}
