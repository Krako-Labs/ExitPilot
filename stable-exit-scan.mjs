import {block,call,word,words,WHSK,USDC} from './hsk-read.mjs';
import {pathToFileURL} from 'node:url';
const USDT='0xf1b50ed67a9e2cc94ad3c477779e2d4cbfff9029';
const FACTORY='0x972cA9D1662F5e029cD18327D29026532E84c742',QUOTER='0x603f70466fDdbE3F238220B9a74FFF419a2BbFDD';
export function poolAddress(raw){const [a]=words(raw,1);if(a>=2n**160n)throw Error('pool ABI');return a?'0x'+a.toString(16).padStart(40,'0'):null}
export function scanExit(at,read=call){const results=[];for(const [symbol,to] of [['USDC',USDC],['USDT',USDT]]){let decimals;try{[decimals]=words(read(to,'0x313ce567',at),1);if(decimals!==6n)throw Error('stable unit')}catch{results.push({symbol,status:'TOKEN_UNVERIFIED'});continue}
for(const fee of [100,500,3000,10000]){let pool;try{pool=poolAddress(read(FACTORY,'0x1698ee82'+word(WHSK)+word(to)+word(fee),at))}catch{results.push({symbol,fee,status:'POOL_READ_FAILED'});continue}if(!pool){results.push({symbol,fee,status:'NO_POOL'});continue}for(const quantity of [1n,10n]){try{const [out,,,gas]=words(read(QUOTER,'0xc6a5026a'+word(WHSK)+word(to)+word(quantity*10n**18n)+word(fee)+word(0),at),4);results.push({symbol,fee,pool,quantity:String(quantity),outRaw:String(out),gas:String(gas),status:out>0n?'QUOTE_READ':'ZERO_OUTPUT'})}catch{results.push({symbol,fee,pool,quantity:String(quantity),status:'QUOTE_UNAVAILABLE'})}}}}return results}
export function run(){const b=block();return {mode:'PUBLIC_READ_ONLY',block:b.number,hash:b.hash,results:scanExit(b.number),limit:'Independent same-block quotes; not executable liquidity or a trade recommendation. No wallet, transaction, HSP or gas spend.'}}
if(import.meta.url===pathToFileURL(process.argv[1]||'').href)console.log(JSON.stringify(run(),null,2));
