import {block,quote,price,WHSK,USDC,HSK_FEED,USDC_FEED} from './hsk-read.mjs';
import {pathToFileURL} from 'node:url';
export function assess({q,h,u,now,peak,limitBps=100,maxLossBps=1000}){
 const hold=reason=>({action:'HOLD',reason,execution:'NOT_AUTHORIZED'});
 if(![now,h?.updated,u?.updated,limitBps,maxLossBps].every(Number.isSafeInteger)||limitBps<0||limitBps>10000||maxLossBps<1||maxLossBps>10000||now-h.updated>3600||now-u.updated>86400||h.updated>now||u.updated>now)return hold('oracle freshness');
 try{const p=BigInt(h.answer),s=BigInt(u.answer),k=BigInt(peak),a=BigInt(q.inRaw),out=BigInt(q.outRaw);if(p<=0n||s<=0n||k<=0n||a<=0n||out<=0n||q.from!==WHSK||q.to!==USDC)return hold('invalid');
 if(p*10000n>k*BigInt(10000-maxLossBps))return hold('drawdown threshold not reached');
 const fair=a*p*1000000n/(s*10n**18n);if(!fair||out*10000n<fair*BigInt(10000-limitBps))return hold('DEX quote below oracle bound');
 const min=out*BigInt(10000-limitBps)/10000n;if(!min||min*10000n<fair*BigInt(10000-limitBps))return hold('minimum output below oracle bound');
 return {action:'EXIT_PROPOSAL',minOutRaw:String(min),execution:'NOT_AUTHORIZED'};
 }catch{return hold('invalid numeric data')}
}
export function observe(){const b=block(),q=quote(WHSK,USDC,10n**18n,b.number),h=price(HSK_FEED,b.number),u=price(USDC_FEED,b.number);const peak=String(BigInt(h.answer)*125n/100n);return {mode:'LIVE_READ_ONLY + HYPOTHETICAL POSITION/PEAK',block:b.number,hash:b.hash,at:new Date().toISOString(),quote:q,oracle:{h,u},hypotheticalPeak:peak,decision:assess({q,h,u,peak,now:Math.floor(Date.now()/1000)}),disclaimer:'No wallet, order or transaction. Oracle and DEX are distinct data mechanisms; not independent chain consensus.'}}
if(import.meta.url===pathToFileURL(process.argv[1]||'').href)console.log(JSON.stringify(observe(),null,2));

