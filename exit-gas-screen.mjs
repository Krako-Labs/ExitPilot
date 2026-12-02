// Same-route native HSK gas converted at the 1-WHSK quote; not independent valuation.
export function exitGasScreen(p, maxBps=100){
 try {
  if(p.symbol!=='USDT'||p.sizeCheck!=='WITHIN_BOUND'||p.gasScenario?.mode!=='2X_QUOTER_SCENARIO_NOT_TRANSACTION_ESTIMATE'||!Number.isSafeInteger(maxBps)||maxBps<0||maxBps>10000)throw Error();
  const a=BigInt(p.oneRaw),b=BigInt(p.tenRaw),g=BigInt(p.gasScenario.budgetWei),unit=10n**18n;
  if(a<=0n||b<=0n||g<=0n)throw Error();
  const gas=(a*g+unit-1n)/unit, bps=(gas*10000n+b-1n)/b;
  return {mode:'SAME_ROUTE_GAS_PROXY',gasUSDTMinor:String(gas),gasBps:String(bps),screen:bps<=BigInt(maxBps)?'WITHIN_PROXY_BOUND':'HOLD_GAS_PROXY',action:'HOLD',execution:'NOT_AUTHORIZED'};
 }catch{return {mode:'GAS_PROXY_UNAVAILABLE',action:'HOLD',execution:'NOT_AUTHORIZED'}}
}
