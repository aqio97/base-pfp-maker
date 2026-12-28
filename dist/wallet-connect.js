// Address connection and user-initiated Base switch, using the wallet's own injected provider.
// No automatic request or automatic network switch, signature, transaction, token approval,
// external SDK, direct RPC endpoint, persistence, or security bypass.
(()=>{
"use strict";
const $=id=>document.getElementById(id);
const providers=[];
let selected=null,account=null,chain=null,pending=false,epoch=0,session=null,blocked=false;
const allowed=new Set(["eth_requestAccounts","eth_chainId"]);
const validAddress=a=>typeof a==="string"&&/^0x[0-9a-fA-F]{40}$/.test(a);
const normalizeChain=c=>{try{return "0x"+BigInt(c).toString(16)}catch{return null}};
const isSafetyError=err=>/unsafe|malicious|phish|security|dangerous|blocked|blacklist/i.test(String(err?.message||""));
const status=t=>{$("walletState").textContent=t};
function nameOf(p){return p.isCoinbaseWallet||p.isCoinbaseBrowser?"Base App / Coinbase Wallet":p.isMetaMask?"MetaMask":p.isTrust||p.isTrustWallet?"Trust Wallet":p.isRabby?"Rabby":"Browser wallet"}
function add(p,n){try{if(!p||typeof p.request!=="function"||providers.some(x=>x.provider===p))return;providers.push({provider:p,name:String(n||nameOf(p)).slice(0,70)})}catch{}}
function detect(){try{add(window.bitkeep?.ethereum,"Bitget Wallet");if(Array.isArray(window.ethereum?.providers))window.ethereum.providers.forEach(p=>add(p));else add(window.ethereum);add(window.trustwallet?.ethereum,"Trust Wallet");add(window.okxwallet,"OKX Wallet");add(window.phantom?.ethereum,"Phantom")}catch{}}
function update(){
 window.aqioMintChanged?.();
 const old=$("walletChoice").value;$("walletChoice").replaceChildren();
 providers.forEach((w,i)=>{let o=document.createElement("option");o.value=String(i);o.textContent=w.name;$("walletChoice").append(o)});
 if(providers.some((_,i)=>String(i)===old))$("walletChoice").value=old;
 $("walletChoice").disabled=pending||!!account||blocked;
 $("walletChoice").hidden=providers.length===0;
 $("walletChoiceLabel").hidden=providers.length===0;
 $("walletAvailability").textContent=providers.length?providers.length+" compatible wallet"+(providers.length===1?"":"s")+" detected.":"No compatible wallet detected. Open this site in the Bitget Wallet DApp browser or another wallet browser.";
 $("wallet").textContent=account?account.slice(0,6)+"…"+account.slice(-4):"Connect Wallet";
 $("wallet").title=account||"Connect an available wallet (address only)";
 $("connectWallet").disabled=pending||!!account||blocked||!providers.length;
 $("connectWallet").hidden=!!account;
 $("connectWallet").textContent=pending?"Waiting for wallet…":"Connect selected wallet";
 $("detachWallet").hidden=!account&&!pending;
 $("detachWallet").textContent=pending?"Cancel waiting":"Disconnect locally";
 $("refreshWallets").disabled=pending||!!account||blocked;
 $("walletAddress").hidden=!account;
 $("walletAddress").textContent=account?account:"";
 $("switchBase").hidden=!account||blocked||chain==="0x2105";
 $("switchBase").disabled=pending||$("switchBase").hidden;
 $("switchBase").textContent=pending?"Waiting for wallet…":"Switch to Base Mainnet";
 $("walletChain").textContent=account?(chain==="0x2105"?"Base Mainnet (8453)":chain?"Other network ("+chain+")":"Network unavailable"):"Not connected";
}
function discover(){detect();try{window.dispatchEvent(new Event("eip6963:requestProvider"))}catch{}update()}
window.addEventListener("eip6963:announceProvider",e=>{try{add(e.detail?.provider,e.detail?.info?.name);update()}catch{}});
function detach(){epoch++;if(session){const {provider,listeners}=session;for(const [event,fn] of listeners)try{provider.removeListener?.(event,fn)}catch{}session=null}selected=null;account=null;chain=null;pending=false;update()}
function subscribe(p,run){const on=(ev,fn)=>{try{if(typeof p.on==="function"){p.on(ev,fn);session.listeners.push([ev,fn])}}catch{}};session={provider:p,listeners:[]};const current=()=>run===epoch&&selected===p;on("accountsChanged",a=>{if(!current())return;if(!validAddress(a?.[0])){detach();status("Wallet disconnected.");return}account=a[0];update();status("Wallet public address updated. No transaction sent.")});on("chainChanged",c=>{if(!current())return;chain=normalizeChain(c);update();status("Wallet network updated. No transaction sent.")});on("disconnect",()=>{if(!current())return;detach();status("Wallet disconnected.")})}
async function request(p,method){if(!allowed.has(method))throw new Error("Unsupported request");return p.request({method})}
$("switchBase").addEventListener("click",async()=>{
 if(pending||blocked||!account||!selected||chain==="0x2105")return;
 const run=epoch,p=selected;
 pending=true;update();
 status("Review the switch to Base Mainnet (8453). Cancel any signature, payment or security warning.");
 try{
  await p.request({method:"wallet_switchEthereumChain",params:[{chainId:"0x2105"}]});
  if(run!==epoch)return;
  const actual=normalizeChain(await request(p,"eth_chainId"));
  if(run!==epoch)return;
  chain=actual;
  status(chain==="0x2105"?"Base Mainnet confirmed. No transaction sent.":"Base Mainnet not confirmed. Check your wallet network before continuing.");
 }catch(err){
  if(run!==epoch)return;
  if(isSafetyError(err)){blocked=true;detach();status("Wallet security warning or block detected. Stop here.");return}
  const code=Number(err?.code);
  if(code===4001)status("Network switch declined. No transaction sent.");
  else if(code===-32002)status("A request is already pending. Check your wallet.");
  else status("Could not confirm the switch. Select Base Mainnet in your wallet and reconnect.");
 }finally{if(run===epoch){pending=false;update()}}
});
async function connect(){
 if(pending||account||blocked)return;
 detect();const entry=providers[Number($("walletChoice").value)];if(!entry){status("No compatible injected wallet detected.");update();return}
 const run=++epoch,p=entry.provider;selected=p;pending=true;update();status("Approve public address access only in your wallet. Cancel if the wallet displays a security warning.");
 try{
  const addresses=await request(p,"eth_requestAccounts");if(run!==epoch)return;
  if(!validAddress(addresses?.[0]))throw new Error("Invalid public address");
  account=addresses[0];
  try{chain=normalizeChain(await request(p,"eth_chainId"))}catch(err){if(isSafetyError(err))throw err;chain=null}
  if(run!==epoch)return;
  subscribe(p,run);status("Public address connected"+(chain==="0x2105"?" on Base Mainnet":"")+". No transaction or signature requested.");
 }catch(err){if(run!==epoch)return;account=null;chain=null;selected=null;
  const security=isSafetyError(err);
  if(security){blocked=true;status("Wallet security warning or block detected. Stop here.")}
  else if(Number(err?.code)===4001)status("Wallet connection declined. No data was accessed.");
  else if(Number(err?.code)===-32002)status("A wallet request is already pending. Close or cancel it in your wallet.");
  else status("Connection unavailable. No transaction was sent. Do not bypass any security warning.");
 }finally{if(run===epoch){pending=false;update()}}
}
$("wallet").addEventListener("click",()=>{discover();if(providers.length===1)return connect()});
$("refreshWallets").addEventListener("click",()=>{discover();status(providers.length?"Choose a wallet to share your public address.":"No compatible injected wallet detected.")});
$("connectWallet").addEventListener("click",connect);
$("detachWallet").addEventListener("click",()=>{detach();status("Disconnected locally. To revoke previously granted address access, use your wallet's permissions settings.")});
window.addEventListener("hashchange",()=>{if(location.hash==="#walletPanel")discover()});
window.aqioConnection=()=>account&&!pending&&!blocked?{account,provider:selected}:null;
discover();
})();
