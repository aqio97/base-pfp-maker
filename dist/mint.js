(()=>{
'use strict'
const E=window.ethers, to='0x78A29E1437d7CB2c99B2D8027E8F986075942d0b', price=500000000000000n
const codeHash='0x8a705f58aa5201aeae0251e94ae6b4e4b3c73f06d62def52957554236434b22f'
const iface=new E.Interface(['function MINT_PRICE() view returns(uint256)','function totalMinted() view returns(uint256)','function maxSupply() view returns(uint256)','function payoutRecipient() view returns(address)','event Minted(address indexed minter,uint256 indexed tokenId,string metadataURI)'])
const key='aqio:mint:8453:'+to, info=t=>$('mintInfo').textContent=t
let quote,busy=false,revision=0,record,uncertain=false
const stop=t=>{throw Error('AQIO '+t)}
function clear(){$('inspection').hidden=true;revision++;quote=null;$('payConsent').checked=false;$('pay').disabled=true;$('mintReview').hidden=true}
window.aqioMintChanged=()=>{if(quote)info('Wallet changed. Verify again.');clear()}
$('cid').oninput=()=>{clear();if(!record)info('')}
$('payConsent').onchange=()=>{$('pay').disabled=!quote||busy||!$('payConsent').checked}
async function read(calls){
 const body=[['eth_chainId'],...calls].map(([method,...params],id)=>({jsonrpc:'2.0',id,method,params}))
 let rows
 try{
 const response=await fetch('https://mainnet.base.org',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'omit',body:JSON.stringify(body),signal:AbortSignal.timeout(16000)})
 if(!response.ok)stop('Base unavailable. Try checking again later.')
 rows=await response.json()
 if(!Array.isArray(rows))throw Error()
 }catch{
 const w=window.aqioConnection()
 if(!w)stop('Base unavailable. Try again later.')
 const allowed=new Set(['eth_chainId','eth_getCode','eth_call','eth_getBalance','eth_estimateGas','eth_gasPrice','eth_getTransactionReceipt','eth_getTransactionByHash'])
 rows=[]
 for(const {method,params,id} of body){
  if(!allowed.has(method))stop('Unsupported check.')
  const result=await w.provider.request({method,params})
  if(!id&&BigInt(result)!==8453n)stop('Select Base Mainnet.')
  rows.push({id,result})
 }
 }
 const results=body.map(({id})=>{const row=rows.find(r=>r.id===id);if(!row||row.error)stop('Base could not verify this request. Check your balance and transaction history.');return row.result})
 if(BigInt(results.shift())!==8453n)stop('Wrong network.')
 return results
}
async function verifyWallet(q){
 const w=window.aqioConnection()
 if(!w||q.provider!==w.provider||q.account!==w.account)stop('Connect your wallet and verify again.')
 const ask=method=>w.provider.request({method})
 if(BigInt(await ask('eth_chainId'))!==8453n)stop('Select Base Mainnet (8453) in your wallet.')
 const [a]=await ask('eth_accounts')
 if(!a||a.toLowerCase()!==q.account.toLowerCase())stop('Wallet account changed. Reconnect.')
}
async function loadFile(cid){
 for(const host of ['https://ipfs.io/ipfs/','https://gateway.pinata.cloud/ipfs/']){
  try{
   const res=await fetch(host+cid,{credentials:'omit',signal:AbortSignal.timeout(16000)})
   if(!res.ok)continue
   const text=await res.text()
   if(text.length>5000000)continue
   const obj=JSON.parse(text)
   if(typeof obj.name!=='string'||!obj.name.trim()||obj.name.length>60||typeof obj.image!=='string'||!/^data:image\/png;base64,iVBORw0KGgo[A-Za-z0-9+/=]+$/.test(obj.image)||obj.animation_url||obj.external_url)continue
   const image=new Image();image.src=obj.image;await image.decode()
   if(image.naturalWidth!==1024||image.naturalHeight!==1024)continue
   return obj
  }catch{}
 }
 stop('Cannot read this avatar. Pin the downloaded JSON as a public file, wait for IPFS and check the file CID.')
}
async function simulate(q){
 await verifyWallet(q)
 const tx={from:q.account,to,value:E.toQuantity(price),data:q.data,chainId:'0x2105'}
 const names=['MINT_PRICE','payoutRecipient','maxSupply','totalMinted']
 const [code,cost,owner,max,count,balance,gas,rate,token]=await read([
 ['eth_getCode',to,'latest'],...names.map(n=>['eth_call',{to,data:iface.encodeFunctionData(n)},'latest']),
 ['eth_getBalance',q.account,'latest'],['eth_estimateGas',tx],['eth_gasPrice'],['eth_call',tx,'latest']])
 if(E.keccak256(code)!==codeHash||BigInt(cost)!==price||BigInt(max)!==10000n||BigInt(owner)!==BigInt('0x7540ad9Fd0DA5Cd85702fc2D6635e830A2984E37'))stop('Contract verification failed. Stop.')
 if(BigInt(count)>=10000n||BigInt(token)<1n)stop('Mint unavailable.')
 const fee=BigInt(gas)*BigInt(rate)
 if(BigInt(balance)<price+fee)stop('Insufficient ETH for the price and estimated network fee.')
 await verifyWallet(q)
 if(revision!==q.rev)stop('Selection changed. Verify again.')
 return {tx,fee}
}
function parsePath(){
 const raw=$('cid').value.trim()
 const path=raw.replace(/^https:\/\/[a-z0-9.-]+\/ipfs\//i,'').replace(/^ipfs:\/\//i,'').split(/[?#]/)[0]
 if(path.length>193||!/^(Qm[1-9A-HJ-NP-Za-km-z]{44}|b[a-z2-7]{50,110})(\/[a-zA-Z0-9_-][a-zA-Z0-9_.-]*\.json)?$/i.test(path))stop('Use a file CID or an IPFS link to a JSON file.')
 return path
}
$('inspect').onclick=()=>run('preview')
const historyKey=key+':confirmed'
function historyList(){
 const list=JSON.parse(localStorage.getItem(historyKey)||'[]')
 return Array.isArray(list)?list.filter(x=>x&&E.isHexString(x.hash,32)&&/^\d+$/.test(x.id)).slice(0,5):[]
}
function displayHistory(){
 const list=historyList()
 $('receipts').replaceChildren()
 for(const item of list){
  const a=document.createElement('a')
  a.href='https://basescan.org/tx/'+item.hash;a.target='_blank';a.rel='noopener'
  a.textContent='NFT #'+item.id+' · '+item.hash.slice(0,10)+'… ↗'
  a.style.cssText='display:block;padding:10px 0'
  $('receipts').append(a)
 }
 $('forget').hidden=!list.length
 if(!list.length)$('receipts').textContent='No confirmed mints saved here.'
}
$('forget').onclick=()=>{localStorage.removeItem(historyKey);displayHistory()}
try{displayHistory()}catch{}
function showRecord(){
 $('mintTx').href='https://basescan.org/tx/'+record.hash
 $('mintTx').hidden=$('poll').hidden=false
}
async function receipt(){
 showRecord()
 info('Checking transaction. Do not submit again.')
 const [r,t]=await read([['eth_getTransactionReceipt',record.hash],['eth_getTransactionByHash',record.hash]])
 if(!r)return info('Not confirmed yet. Check status again later. Do not submit again.')
 if(!t||t.to?.toLowerCase()!==to.toLowerCase()||t.from.toLowerCase()!==record.account.toLowerCase()||t.input!==record.data||BigInt(t.value)!==price)stop('Transaction mismatch. Check BaseScan.')
 if(BigInt(r.status)!==1n){info('Transaction reverted. Gas may have been charged.');finish();return}
 for(const log of r.logs){
  if(log.address.toLowerCase()!==to.toLowerCase())continue
  const event=iface.parseLog(log)
  if(event?.name==='Minted'&&event.args.minter.toLowerCase()===record.account.toLowerCase()&&event.args.metadataURI===record.uri){
   info('Confirmed on Base · NFT #'+event.args.tokenId+' minted to '+record.account+' · Builder Code included.')
   try{
    const item={id:String(event.args.tokenId),hash:record.hash}
    localStorage.setItem(historyKey,JSON.stringify([item,...historyList().filter(x=>x.hash!==record.hash)].slice(0,5)))
    displayHistory()
   }catch{}
   $('cid').value='';finish();return
  }
 }
 stop('Mint event not found. Check BaseScan before doing anything else.')
}
function finish(){localStorage.removeItem(key);record=null;$('poll').hidden=true}
async function run(mode){
 if(busy||uncertain)return
 busy=true;$('inspect').disabled=true;$('cid').disabled=$('mint').disabled=$('pay').disabled=$('poll').disabled=true
 let sending=false
 try{
  record=record||JSON.parse(localStorage.getItem(key)||'null')
  if(record)return await receipt()
  if(mode==='poll')return
  if(mode==='preview'){
   clear();$('inspection').hidden=true
   const path=parsePath()
   info('Reading public IPFS metadata…')
   const obj=await loadFile(path)
   $('proof').src=obj.image;$('proofName').textContent=obj.name+' · 1024 × 1024'
   $('inspection').hidden=false;info('Preview only. Connect to simulate before minting.');return
  }
  if(mode==='verify'){
   clear();$('mintTx').hidden=true
   const cid=parsePath()
   const w=window.aqioConnection()
   if(!w){location.hash='walletPanel';stop('Connect and return here to verify your file.')}
   const uri='ipfs://'+cid, {data,dataSuffix}=buildMintRequest(uri)
   const q={...w,rev:revision,uri,data:data+dataSuffix.slice(2)}
   info('Loading pinned image and simulating on Base…')
   const obj=await loadFile(cid)
   const {fee}=await simulate(q)
   quote=q
   $('pinnedName').textContent=obj.name
   $('pinnedImage').src=obj.image
   $('mintDetails').textContent=['Mint this pinned image, not any later edits.','Recipient: '+q.account,'Contract: '+to,'Base Mainnet · 0.0005 ETH','Estimated L2 gas: '+E.formatEther(fee)+' ETH + L1 data fee. Check the final total in your wallet.','Builder Code: bc_o1pxc0vm'].join('\n')
   $('mintReview').hidden=false;info('Simulation passed. No transaction sent.');return
  }
  const q=quote
  if(!q||!$('payConsent').checked)stop('Verify and review the pinned NFT first.')
  info('Rechecking contract and balance…')
  const {tx}=await simulate(q)
  if(localStorage.getItem(key)||!$('payConsent').checked||revision!==q.rev)stop('Review changed. Check your wallet history.')
  clear();sending=true;info('Check the price and contract in your wallet. Cancel if warned.')
  const hash=await q.provider.request({method:'eth_sendTransaction',params:[tx]})
  if(!E.isHexString(hash,32))throw Error()
  record={hash,account:q.account,data:q.data,uri:q.uri}
  showRecord();localStorage.setItem(key,JSON.stringify(record));sending=false;await receipt()
 }catch(e){
  clear()
  if(record)info('Transaction saved. Check BaseScan or refresh status. Do not resend.')
  else if(e.code===4001)info('Wallet request declined.')
  else if(sending){uncertain=true;info('Unknown submission status. Check your wallet history and BaseScan. Do not resend.')}
  else info(e.message?.startsWith('AQIO ')?e.message.slice(5):'Verification unavailable. Check the wallet and network. No mint request sent.')
 }finally{busy=false;$('inspect').disabled=!!record||uncertain;$('poll').disabled=false;$('mint').disabled=$('cid').disabled=!!record||uncertain}
}
for(const [id,mode] of [['mint','verify'],['pay','pay'],['poll','poll']])$(id).onclick=()=>run(mode)
try{if(localStorage.getItem(key))run('poll')}catch{info('Browser storage unavailable. Mint disabled.');$('mint').disabled=true}
})()
