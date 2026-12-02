import {block} from './hsk-read.mjs';
import {scanExit} from './stable-exit-scan.mjs';
import {pathToFileURL} from 'node:url';
// Compare size-dependent output within the SAME stable asset, not dollar parity.
export function inspect(rows,maxImpactBps=100){
 if(!Number.isSafeInteger(maxImpactBps)||maxImpactBps<0||maxImpactBps>10000)throw Error('invalid bound');
 const pairs=[];for(const small of rows.filter(r=>r.status==='QUOTE_READ'&&r.quantity==='1')){
 const large=rows.find(r=>r.status==='QUOTE_READ'&&r.quantity==='10'&&r.symbol===small.symbol&&r.fee===small.fee&&r.pool===small.pool);
 if(!large)continue;
 try{const a=BigInt(small.outRaw),b=BigInt(large.outRaw);if(a<=0n||b<=0n)continue;const expected=a*10n;const loss=expected>b?expected-b:0n;const impact=Number((loss*10000n+expected-1n)/expected);pairs.push({symbol:small.symbol,pool:small.pool,fee:small.fee,oneRaw:String(a),tenRaw:String(b),impactBps:impact,sizeCheck:impact<=maxImpactBps?'WITHIN_BOUND':'HOLD_SIZE_IMPACT',execution:'NOT_AUTHORIZED'});}catch{}
 }return pairs;
}
export function run(){const b=block();return {mode:'PUBLIC_READ_ONLY',block:b.number,hash:b.hash,at:new Date().toISOString(),pairs:inspect(scanExit(b.number)),decision:'HOLD_UNTIL_ORACLE_GAS_AND_WALLET_GATES',limit:'Same-asset independent quotes, not trade execution. USDT parity and gas not verified.'}}
if(import.meta.url===pathToFileURL(process.argv[1]||'').href)console.log(JSON.stringify(run(),null,2));
