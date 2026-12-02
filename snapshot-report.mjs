import {block,rpc,quote,price,WHSK,USDC,HSK_FEED,USDC_FEED} from './hsk-read.mjs';
import {assessSnapshot} from './snapshot.mjs';
import {pathToFileURL} from 'node:url';
export function report(x){return {mode:'LIVE_READ_ONLY + HYPOTHETICAL POSITION',block:x.block.number,hash:x.block.hash,ageSeconds:x.now-Number(BigInt(x.block.timestamp)),oracleAgeSeconds:x.now-x.h.updated,quote:x.q,decision:assessSnapshot(x),execution:'NOT_AUTHORIZED'};}
export function observe(){const b=block(),referenceBlock=rpc('eth_getBlockByNumber',[b.number,false],'https://hashkey.drpc.org'),q=quote(WHSK,USDC,10n**18n,b.number),h=price(HSK_FEED,b.number),u=price(USDC_FEED,b.number);return report({block:b,referenceBlock,q,h,u,now:Math.floor(Date.now()/1000),requestedRaw:q.inRaw,maxSellRaw:q.inRaw,peak:String(BigInt(h.answer)*125n/100n)});}
if(import.meta.url===pathToFileURL(process.argv[1]||'').href)console.log(JSON.stringify(observe(),null,2));
