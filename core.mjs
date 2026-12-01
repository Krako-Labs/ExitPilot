export function decide(x,p) {
 const nums=[x.price,x.peak,x.now,x.observedAt,x.position,x.liquidity,x.slippageBps,p.maxAge,p.drawdownBps,p.maxSell,p.maxSlippageBps,p.minLiquidity];
 if(!nums.every(Number.isFinite)||x.price<=0||x.peak<x.price||x.position<0||x.slippageBps<0||x.liquidity<0||p.maxSell<=0||p.maxAge<0||p.drawdownBps<=0||p.maxSlippageBps<0||p.minLiquidity<0||x.observedAt>x.now||x.now-x.observedAt>p.maxAge) return {action:'HOLD',reason:'invalid-or-stale'};
 const drawdownBps=(x.peak-x.price)/x.peak*10000;
 if(drawdownBps<p.drawdownBps)return {action:'HOLD',reason:'threshold'};
 if(x.liquidity<p.minLiquidity||x.slippageBps>p.maxSlippageBps)return {action:'HOLD',reason:'execution-risk'};
 const size=Math.min(x.position,p.maxSell);
 return size>0?{action:'SELL_PROPOSAL',size,drawdownBps}:{action:'HOLD',reason:'empty'};
}
