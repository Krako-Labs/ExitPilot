import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
const URL='https://testnet.hsk.xyz';
const allowed=new Set(['eth_chainId','eth_getBlockByNumber','eth_getCode','eth_call']);
export function read(method,params=[]){
 if(!allowed.has(method))throw Error('read-only method required');
 const r=JSON.parse(execFileSync('/usr/bin/curl',['-fsS','--max-time','10','-H','Content-Type: application/json','--data',JSON.stringify({jsonrpc:'2.0',id:1,method,params}),URL],{encoding:'utf8',maxBuffer:1000000}));
 if(r.id!==1||r.error||r.result==null)throw Error('RPC failure '+(r.error?.code??''));return r.result;
}
const quantity=/^0x(?:0|[1-9a-f][0-9a-f]*)$/;
const hexbytes=/^0x(?:[0-9a-f]{2})*$/i;
export function codeSize(value){if(typeof value!=='string'||!hexbytes.test(value))throw Error('malformed bytecode');return (value.length-2)/2}
export function abiWords(value,n){if(typeof value!=='string'||!hexbytes.test(value)||value.length!==2+64*n)throw Error('invalid ABI response');return Array.from({length:n},(_,i)=>BigInt('0x'+value.slice(2+i*64,66+i*64)))}
function block(rpc){if(rpc('eth_chainId')!=='0x85')throw Error('wrong chain');const b=rpc('eth_getBlockByNumber',['latest',false]);if(!b||!quantity.test(b.number)||!quantity.test(b.timestamp)||!/^0x[0-9a-f]{64}$/i.test(b.hash))throw Error('invalid block');const t=Number(BigInt(b.timestamp)), now=Math.floor(Date.now()/1000);if(!Number.isSafeInteger(t)||t>now+15||now-t>120)throw Error('stale or future block');return b}
function pinned(rpc,b){if(rpc('eth_getBlockByNumber',[b.number,false])?.hash!==b.hash)throw Error('block changed')}
// Address facts from @hskswap/sdk-core 1.0.3 and smart-order-router 1.0.4; no SDK code imported.
export const contracts={factory:'0x2dC2c21D1049F786C535bF9d45F999dB5474f3A0',quoter:'0x73820d9eE5Bf1BfcD429580320FC7A374E8fa1cC',router:'0xa6914E66690c6794244B5f66a09eAEbf66254237',WHSK:'0xCA8aAceEC5Db1e91B9Ed3a344bA026c4a2B3ebF6',USDT:'0x98B6173A8B7DFc52ce8bc88f1184a918A1CCaa4F',USDCe:'0x18Ec8e93627c893ae61ae0491c1C98769FD4Dfa2'};
const word=v=>BigInt(v).toString(16).padStart(64,'0');
export function probe(rpc=read){
 const b=block(rpc), tag=b.number, bytes={};for(const [k,a] of Object.entries(contracts)){bytes[k]=codeSize(rpc('eth_getCode',[a,tag]));if(!bytes[k])throw Error('missing contract: '+k)}
 const call=(to,data)=>rpc('eth_call',[{to,data},tag]);
 for(const [name,expected] of [['WHSK',18n],['USDT',18n],['USDCe',6n]])if(abiWords(call(contracts[name],'0x313ce567'),1)[0]!==expected)throw Error('token decimals mismatch: '+name);
 const rows=[];
 for(const name of ['USDT','USDCe'])for(const fee of [100,500,3000,10000]){
  const rawPool=abiWords(call(contracts.factory,'0x1698ee82'+word(contracts.WHSK)+word(contracts[name])+word(fee)),1)[0];
  if(rawPool===0n){rows.push({token:name,fee,status:'NO_POOL'});continue}
  if(rawPool>=2n**160n)throw Error('invalid pool address');const pool='0x'+rawPool.toString(16).padStart(40,'0');
  if(!codeSize(rpc('eth_getCode',[pool,tag])))throw Error('pool code missing');
  try{
   const [out,,,gas]=abiWords(call(contracts.quoter,'0xc6a5026a'+word(contracts.WHSK)+word(contracts[name])+word(10n**18n)+word(fee)+word(0)),4);
   if(out<=0n||gas<=0n)throw Error('nonpositive quote');
   rows.push({token:name,fee,pool,status:'QUOTE_ONLY',inRaw:'1000000000000000000',outRaw:String(out),gas:String(gas)});
  }catch(e){rows.push({token:name,fee,pool,status:'QUOTE_UNAVAILABLE',reason:String(e.message).slice(0,120)})}
 }
 pinned(rpc,b);
 return {project:'ExitPilot',mode:'LIVE_TESTNET_READ_ONLY',chainId:133,block:tag,blockHash:b.hash,bytes,rows,execution:'NOT_EXECUTED',note:'Hypothetical quote only; no position, wallet, signature or transaction; no production price inference.'};
}
if(import.meta.url===pathToFileURL(process.argv[1]||'').href)console.log(JSON.stringify(probe(),null,2));
