import {assess} from './live.mjs';
import {WHSK,USDC,HSK_FEED,USDC_FEED} from './hsk-read.mjs';
const hold=reason=>({action:'HOLD',reason,execution:'NOT_AUTHORIZED'});
// Bind the decision to one fresh block and the requested size. No wallet access.
export function assessSnapshot(x){
 try{
 const {block,referenceBlock,q,h,u,now,requestedRaw,maxSellRaw}=x;
 if(!Number.isSafeInteger(now)||!block||!referenceBlock||!/^0x[0-9a-f]{64}$/i.test(block.hash)||block.hash!==referenceBlock.hash||block.number!==referenceBlock.number||block.timestamp!==referenceBlock.timestamp)return hold('block-disagreement');
 const quantity=/^0x(?:0|[1-9a-f][0-9a-f]*)$/;
 if(typeof block.number!=='string'||!quantity.test(block.number)||typeof block.timestamp!=='string'||!quantity.test(block.timestamp))return hold('invalid-block');
 const ts=Number(BigInt(block.timestamp));
 if(!Number.isSafeInteger(ts)||ts>now||now-ts>120)return hold('stale-block');
 if(q.block!==block.number||q.from!==WHSK||q.to!==USDC||h.feed!==HSK_FEED||u.feed!==USDC_FEED||h.decimals!==8||u.decimals!==8||h.updated>ts||u.updated>ts)return hold('snapshot-binding');
 if(BigInt(requestedRaw)<=0n||BigInt(requestedRaw)>BigInt(maxSellRaw)||BigInt(q.inRaw)!==BigInt(requestedRaw))return hold('size-binding');
 return assess(x);
 }catch{return hold('invalid-snapshot')}
}
