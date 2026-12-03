import {decide} from './core.mjs';
const hold=reason=>({action:'HOLD',reason,mode:'SIMULATION'});
export function evaluate({position,primary,reference,quote,now,policy}){
 if(![position,primary,reference,quote,policy].every(v=>v&&typeof v==='object')||!Number.isSafeInteger(now))return hold('shape');
 const ints=[position.units,position.peak,primary.price,reference.price,primary.at,reference.at,quote.at,quote.units,quote.minOut,quote.expectedOut,quote.liquidity,policy.maxAge,policy.maxSell,policy.drawdownBps,policy.maxSlippageBps,policy.minLiquidity,policy.maxDisagreementBps];
 if(!ints.every(v=>Number.isSafeInteger(v)&&v>=0)||!primary.price||!reference.price||!quote.expectedOut||!quote.minOut||!position.units||!policy.maxSell||!policy.drawdownBps||policy.maxSlippageBps>10000||policy.maxDisagreementBps>10000)return hold('invalid');
 if(!Number.isSafeInteger(policy.chain)||policy.chain<=0||typeof policy.router!=='string'||!policy.router.trim())return hold('binding');
 if(typeof position.asset!=='string'||!position.asset||typeof policy.stable!=='string'||!policy.stable||position.asset===policy.stable||primary.source!==policy.primarySource||reference.source!==policy.referenceSource||primary.source===reference.source||!primary.source||!reference.source||[primary.asset,reference.asset,quote.from].some(a=>a!==position.asset)||quote.to!==policy.stable||quote.chain!==policy.chain||quote.router!==policy.router)return hold('binding');
 if([primary.at,reference.at,quote.at].some(at=>at>now||now-at>policy.maxAge))return hold('stale');
 if(BigInt(Math.abs(primary.price-reference.price))*10000n>BigInt(reference.price)*BigInt(policy.maxDisagreementBps))return hold('source-disagreement');
 const size=Math.min(position.units,policy.maxSell);
 if(quote.units!==size||quote.minOut>quote.expectedOut)return hold('quote-size');
 // Explicitly common integer fixture unit; not a token-decimal conversion.
 if(BigInt(quote.expectedOut)>BigInt(size)*BigInt(primary.price)||BigInt(quote.expectedOut)*10000n<BigInt(size)*BigInt(primary.price)*BigInt(10000-policy.maxSlippageBps))return hold('quote-price');
 const slip=Number((BigInt(quote.expectedOut-quote.minOut)*10000n+BigInt(quote.expectedOut)-1n)/BigInt(quote.expectedOut));
 const r=decide({price:primary.price,peak:position.peak,now,observedAt:primary.at,position:position.units,liquidity:quote.liquidity,slippageBps:slip},policy);
 if(r.action!=='SELL_PROPOSAL')return hold(r.reason);
 if(BigInt(quote.minOut)*10000n<BigInt(size)*BigInt(primary.price)*BigInt(10000-policy.maxSlippageBps))return hold('total-price-impact');
 return {...r,mode:'SIMULATION',from:position.asset,to:policy.stable,minOut:quote.minOut,expiresAt:Math.min(primary.at,reference.at,quote.at)+policy.maxAge,execution:'NOT_AUTHORIZED'};
}
export const fixture=()=>({now:100,position:{asset:'RISK',units:10,peak:100},primary:{source:'feed-a',asset:'RISK',price:80,at:99},reference:{source:'feed-b',asset:'RISK',price:80,at:99},quote:{from:'RISK',to:'STABLE',chain:133,router:'fixture-router',at:99,units:4,expectedOut:320,minOut:319,liquidity:1000},policy:{primarySource:'feed-a',referenceSource:'feed-b',chain:133,router:'fixture-router',stable:'STABLE',maxAge:5,maxSell:4,drawdownBps:1000,maxSlippageBps:100,minLiquidity:500,maxDisagreementBps:100}});
