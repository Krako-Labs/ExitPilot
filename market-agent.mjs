import {check as checkQuoteBlock} from './quote-block-check.mjs';
import {exitGasScreen} from './exit-gas-screen.mjs';
import {gasScenario} from './native-gas.mjs';
import {block,rpc,price,HSK_FEED,USDC_FEED} from './hsk-read.mjs';
import {scanExit} from './stable-exit-scan.mjs';
import {inspect} from './route-size-guard.mjs';
import {pathToFileURL} from 'node:url';
export function guard({pairs,h,u,now,blockTime,consistent}){
 const reasons=[];
 if(!consistent||!Number.isSafeInteger(blockTime)||blockTime>now||now-blockTime>120)reasons.push('BLOCK_UNVERIFIED');
 if(!h||!Number.isSafeInteger(h.updated)||h.updated>blockTime||now-h.updated>3600)reasons.push('HSK_ORACLE_STALE_OR_UNKNOWN');
 if(!u||!Number.isSafeInteger(u.updated)||u.updated>blockTime||now-u.updated>86400)reasons.push('USDC_ORACLE_STALE_OR_UNKNOWN');
 const candidates=pairs.filter(p=>p.sizeCheck==='WITHIN_BOUND'&&p.symbol==='USDT');
 if(!candidates.length)reasons.push('NO_USDT_SIZE_BOUND');
 reasons.push('USDT_INDEPENDENT_VALUATION_UNVERIFIED','GAS_AND_POSITION_UNVERIFIED');
 return {action:'HOLD',reasons,candidates,execution:'NOT_AUTHORIZED'};
}
export function reconcile(g,raw){return {...g,ai:raw==='HOLD'?'AGREES_WITH_HOLD':'REJECTED_MODEL_OUTPUT',action:'HOLD',execution:'NOT_AUTHORIZED'};}
export async function run(){
 const b=block(),t=Number(BigInt(b.timestamp)),now=Math.floor(Date.now()/1000);let rb,h,u;
 try{rb=rpc('eth_getBlockByNumber',[b.number,false],'https://hashkey.drpc.org')}catch{}
 try{h=price(HSK_FEED,b.number)}catch{}try{u=price(USDC_FEED,b.number)}catch{}
 const rows=scanExit(b.number);let gasPriceWei;try{gasPriceWei=rpc('eth_gasPrice')}catch{}
 const pairs=inspect(rows).map(p=>({...p,gasScenario:gasScenario(rows.find(r=>r.pool===p.pool&&r.quantity==='10'&&r.fee===p.fee&&r.symbol===p.symbol)?.gas,gasPriceWei)})),g=guard({pairs,h,u,now,blockTime:t,consistent:rb?.hash===b.hash&&rb?.timestamp===b.timestamp});
 const r=await fetch('http://127.0.0.1:11434/api/generate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({model:'gemma3:4b',prompt:'You are a read-only exit risk reviewer. Mandatory valuation and gas evidence must be verified before any proposal. If missing, reply HOLD only. Evidence: '+JSON.stringify(g),stream:false,options:{temperature:0,num_predict:12}}),signal:AbortSignal.timeout(30000)});if(!r.ok)throw Error('model HTTP');const v=await r.json();if(v.model!=='gemma3:4b'||v.done!==true)throw Error('model');
 return {mode:'PUBLIC READ ONLY + AI RISK REVIEW',block:b.number,hash:b.hash,quoteBlockCheck:checkQuoteBlock(b.number,b.hash),at:new Date().toISOString(),oracle:{h,u},gasPriceWei:gasPriceWei??null,pairs:pairs.map(p=>({...p,gasProxy:exitGasScreen(p)})),model:v.model,raw:v.response,decision:reconcile(g,v.response.trim()),limit:'No verified USDT oracle, gas or position; no executable proposal or trade.'};
}
if(import.meta.url===pathToFileURL(process.argv[1]||'').href)console.log(JSON.stringify(await run(),null,2));
