import {pathToFileURL} from 'node:url';
// Gas is denominated in native HSK. Quoter units are a scenario, not eth_estimateGas.
export function gasScenario(units,priceWei){try{const n=BigInt(units),p=BigInt(priceWei);if(n<=0n||p<=0n||n>100000000n||p>10n**18n)throw Error();return {units:String(n),priceWei:String(p),budgetWei:String(2n*n*p),mode:'2X_QUOTER_SCENARIO_NOT_TRANSACTION_ESTIMATE',execution:'NOT_AUTHORIZED'};}catch{return {mode:'GAS_UNKNOWN',execution:'NOT_AUTHORIZED'}}}
