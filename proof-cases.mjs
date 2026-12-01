import {assessSnapshot} from './snapshot.mjs';
import {WHSK,USDC,HSK_FEED,USDC_FEED} from './hsk-read.mjs';
export function proofCases(){
 return ['Bound snapshot','Conflicting block','Stale block'].map((label,i)=>{
 const block={number:'0x1',timestamp:'0x64',hash:'0x'+'a'.repeat(64)};
 const input={block,referenceBlock:{...block},now:101,requestedRaw:'1000000000000000000',maxSellRaw:'1000000000000000000',q:{block:block.number,from:WHSK,to:USDC,inRaw:'1000000000000000000',outRaw:'1000000'},h:{feed:HSK_FEED,decimals:8,answer:'100000000',updated:99},u:{feed:USDC_FEED,decimals:8,answer:'100000000',updated:99},peak:'125000000'};
 if(i===1)input.referenceBlock.hash='0x'+'b'.repeat(64);
 if(i===2)input.now=221;
 return {label,input,baseline:'Fixed stop: SELL_PROPOSAL',guarded:assessSnapshot(input),evidenceMode:'SYNTHETIC_SNAPSHOT'};
 });
}
