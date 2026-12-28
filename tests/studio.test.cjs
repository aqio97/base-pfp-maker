const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
const app=fs.readFileSync('dist/app.js','utf8'),mint=fs.readFileSync('dist/mint.js','utf8')
const elements={}, $=id=>elements[id]??={replaceChildren(){},append(){}}
const ethers=require('../dist/ethers.umd.min.js')
test('Pinata preview without wallet, invalid paths, and mint encoding',async()=>{
 const ctx={$,window:{ethers},localStorage:{getItem:()=>null},TextEncoder,AbortSignal,
 Image:class{naturalWidth=1024;naturalHeight=1024;async decode(){}},
 fetch:async url=>{ctx.url=url;return {ok:true,text:async()=>JSON.stringify({name:'AQIO',image:'data:image/png;base64,iVBORw0KGgoAAA'})}}}
 vm.runInNewContext(app.match(/function buildMintRequest[^]*?\n}/)[0],ctx)
 vm.runInNewContext(mint,ctx)
 const path='bafybeicuddekhniqcvtax7xle5hfufjrbfpfvm722j4x2cjlyphvayu45e/my-base-pfp.json'
 $('cid').value='https://orange-recent-sole-296.mypinata.cloud/ipfs/'+path
 await $('inspect').onclick()
 assert.equal(ctx.url,'https://ipfs.io/ipfs/'+path)
 assert.equal($('inspection').hidden,false)
 $('cid').value=path+'/../bad.json'
 await $('inspect').onclick()
 assert.equal($('inspection').hidden,true)
 const {data,dataSuffix}=ctx.buildMintRequest('ipfs://'+path)
 assert.equal(data,new ethers.Interface(['function mint(string)']).encodeFunctionData('mint',['ipfs://'+path]))
 assert.equal(ethers.toUtf8String(dataSuffix.slice(0,24)),'bc_o1pxc0vm')
})
test('undo and redo restore the design',()=>{
 const ctx={$,window:{},state:{fur:0},adjust:{scale:100},uploaded:null,render(){ctx.window.trackAvatar()}}
 vm.runInNewContext(app.slice(app.lastIndexOf(';(()=>{')),ctx)
 ctx.state.fur=3;ctx.render();$('undo').onclick();assert.equal(ctx.state.fur,0)
 $('redo').onclick();assert.equal(ctx.state.fur,3)
})
