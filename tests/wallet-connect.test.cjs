const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const code=fs.readFileSync('dist/wallet-connect.js','utf8');
class Element{
 constructor(){this.value='';this.checked=false;this.hidden=false;this.disabled=false;this.textContent='';this.children=[];this.handlers={}}
 replaceChildren(){this.children=[];this.value=''}
 append(x){this.children.push(x);if(this.children.length===1)this.value=x.value}
 addEventListener(n,f){this.handlers[n]=f}
}
function setup(provider,bitkeep){
 const elements=new Map(),get=id=>{if(!elements.has(id))elements.set(id,new Element());return elements.get(id)};
 const events={};
 const window={bitkeep,ethereum:provider,addEventListener:(n,f)=>events[n]=f,dispatchEvent:e=>events[e.type]?.(e)};
 vm.runInNewContext(code,{window,document:{getElementById:get,createElement:()=>new Element()},location:{hash:''},Event:class{constructor(type){this.type=type}}});
 return {get,events,click:async(id)=>get(id).handlers.click?.(),change:id=>get(id).handlers.change?.()};
}
const wallet='0x1111111111111111111111111111111111111111';
async function main(){
 let calls=[],listeners={};
 const p={isCoinbaseWallet:true,request:async({method})=>{calls.push(method);return method==='eth_requestAccounts'?[wallet]:'0x2105'},on:(e,f)=>listeners[e]=f,removeListener:e=>delete listeners[e]};
 const a=setup(p);
 assert.deepEqual(calls,[]);assert.equal(a.get('connectWallet').disabled,false);
 await a.click('connectWallet');assert.deepEqual(calls,['eth_requestAccounts','eth_chainId']);assert.equal(a.get('walletAddress').textContent,wallet);assert.match(a.get('walletChain').textContent,/Base Mainnet/);
 listeners.chainChanged('0x1');assert.match(a.get('walletChain').textContent,/Other network/);
 await a.click('detachWallet');assert.equal(a.get('walletAddress').hidden,true);assert.equal(a.get('wallet').textContent,'Connect Wallet');assert.equal(Object.keys(listeners).length,0);
 let blockedCalls=0;const b=setup({request:async()=>{blockedCalls++;throw new Error('Unsafe site blocked by wallet')}});
 await b.click('connectWallet');assert.equal(b.get('connectWallet').disabled,true);assert.match(b.get('walletState').textContent,/security warning or block/);await b.click('connectWallet');assert.equal(blockedCalls,1);
 const c=setup(undefined);assert.equal(c.get('connectWallet').disabled,true);assert.match(c.get('walletAvailability').textContent,/No compatible/);
 let cancelledCalls=0;const d=setup({request:async()=>{cancelledCalls++;throw {code:4001,message:'User denied'}}});await d.click('connectWallet');assert.match(d.get('walletState').textContent,/declined/);assert.equal(cancelledCalls,1);
 const bit=setup(undefined,{ethereum:p});calls=[];await bit.click('wallet');assert.deepEqual(calls,['eth_requestAccounts','eth_chainId']);assert.equal(bit.get('walletAddress').textContent,wallet);
 for(const result of ['ok','unchanged','deny','unsafe']){
  let network='0x1',count=0;
  const ui=setup(undefined,{ethereum:{request:async req=>{
   if(req.method==='eth_requestAccounts')return [wallet];
   if(req.method==='eth_chainId')return network;
   assert.equal(JSON.stringify(req),JSON.stringify({method:'wallet_switchEthereumChain',params:[{chainId:'0x2105'}]}));
   count++;
   if(result==='deny')throw {code:4001};
   if(result==='unsafe')throw Error('Unsafe site');
   if(result==='ok')network='0x2105';
  }}});
  await ui.click('connectWallet');assert.equal(count,0);assert.equal(ui.get('switchBase').hidden,false);
  await Promise.all([ui.click('switchBase'),ui.click('switchBase')]);assert.equal(count,1);
  assert.match(ui.get('walletState').textContent,({ok:/confirmed/,unchanged:/not confirmed/,deny:/declined/,unsafe:/Stop here/})[result]);
  assert.equal(ui.get('switchBase').hidden,['ok','unsafe'].includes(result));
 }
 console.log('PASS: no automatic request; direct Bitget connection; EIP-1193 address/chain; local disconnect; security block; no provider; user rejection.');
}
main().catch(e=>{console.error(e);process.exitCode=1});
