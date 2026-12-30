/* Loads everything at the same time, joins the Playgama Bridge, and starts the game. */
(async()=>{
 const KEY='himal-heat-1',$=i=>document.getElementById(i),go=$('go'),B=window.bridge;let ok=false,shown=0,want=null;
 const say=window.__say=p=>{p=Math.max(shown,Math.min(1,p));shown=p;const t=Math.round(p*100);go.style.setProperty('--p',t+'%');if(want&&go.classList.contains('ld'))go.textContent='Starting '+t+'%';if(ok)try{B.setGameLoadingProgress(t)}catch(e){}};
 // a press on Play before the game is ready is remembered
 for(const b of['go','brb'])$(b).addEventListener('click',()=>{if(go.classList.contains('ld')){want=b;go.textContent='Starting '+Math.round(shown*100)+'%'}});
 const T={},SIZE={"three.min.js": 669884, "art.js": 31505, "game.js": 513821, "models.bin": 1554054},sum=Object.values(SIZE).reduce((a,b)=>a+b),upd=()=>say(.02+.5*Object.values(T).reduce((a,b)=>a+b,0)/sum);
 const get=async f=>{const r=await fetch(f);if(!r.ok)throw f;const R=r.body.getReader(),C=[];let n=0;for(;;){const{done,value}=await R.read();if(done)break;C.push(value);n+=value.length;if(SIZE[f]){T[f]=Math.min(SIZE[f],n);upd()}}return new Blob(C)};
 const run=f=>new Promise((y,n)=>{const e=document.createElement('script');e.src=f;e.onload=y;e.onerror=n;document.body.append(e)}),exec=async c=>{const e=document.createElement('script');e.textContent=await(await c).text();document.body.append(e)},nap=()=>new Promise(r=>setTimeout(r));
 const unpack=async(b,slow)=>{let u;if(window.DecompressionStream)u=new Uint8Array(await new Response(b.stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer());else{if(!window.fflate)await run('inflate.js');u=fflate.unzlibSync(new Uint8Array(await b.arrayBuffer()))}
  const n=new DataView(u.buffer,u.byteOffset).getUint32(0,true),H=JSON.parse(new TextDecoder().decode(u.subarray(4,4+n))),ST={p:[3,2],n:[3,1],i:[3,2],k:[1,1],b:[4,1],w:[4,1],l:[3,2],m:[3,2]},M={};let o=4+n;
  for(const[k,c,s,F,lt]of H){const m=M[k]={c,s,lt};for(const f in F){const[st,sz]=ST[f],L=F[f],N=L/sz,D=sz===2?new Uint16Array(N):new Uint8Array(N);for(let q=0,w=o;q<st;q++){let v=0;for(let i=q;i<N;i+=st,w++){const z=sz===2?u[w]|u[w+N]<<8:u[w];v+=z&1?-((z+1)>>1):z>>1;D[i]=v}}o+=L;m[f]=new Uint8Array(D.buffer)}if(slow)await new Promise(r=>setTimeout(r,12))}return M};
 const code=['three.min.js','art.js','game.js'].map(get),models=get('models.bin').then(b=>unpack(b)).then(M=>{window.MODELS=M});for(const c of code)c.catch(()=>{});
 const fonts=Promise.race([Promise.all([document.fonts.load('700 40px Khand','अ१'),document.fonts.load('700 40px "Barlow Condensed"','A')]),new Promise(r=>setTimeout(r,2500))]).catch(()=>{});
 const lib=exec(code[0]);lib.catch(()=>{});
 if(B)try{await Promise.race([B.initialize(),new Promise((_,n)=>setTimeout(n,12000))]);ok=true}catch(e){}
 let saved=null;try{saved=localStorage.getItem('battle-nepal')||localStorage.getItem('himal-heat-1')}catch(e){}if(ok)try{const d=(await B.storage.get([KEY]))[0];saved=d==null?null:typeof d==='string'?d:JSON.stringify(d)}catch(e){}
 // saving: one write at most every 3 seconds, and at once when the page is hidden
 let next=null,timer=0,lastW=0;const flush=()=>{clearTimeout(timer);timer=0;if(next===null||!ok)return;const v=next;next=null;lastW=Date.now();try{B.storage.set([KEY],[v]).catch(()=>{})}catch(e){}};
 const data={getItem:()=>saved,setItem:(k,v)=>{if(v===saved)return;saved=next=v;try{localStorage.setItem('battle-nepal',v)}catch(e){}if(!timer)timer=setTimeout(flush,Math.max(0,3000-(Date.now()-lastW)))}};
 const cg=window.__cg={game:null,data,muted:false};
 // the platform, an advert or a hidden page can stop the game and its sound
 const why={};let AC=null;const hold=(k,v)=>{why[k]=v;const h=why.pause||why.ad;if(!!h!==!!window.__hold){window.__hold=!!h;if(h)try{document.exitPointerLock()}catch(e){}}if(AC){if(h||why.hide)AC.suspend();else AC.resume()}};
 window.__pg={audio(a){AC=a;if(window.__hold)a.suspend()},msg(n,o){if(ok)try{B.platform.sendMessage(n,o)}catch(e){}},ad(){if(ok)try{if(B.advertisement.isInterstitialSupported)B.advertisement.showInterstitial('mission_end')}catch(e){}}};
 document.addEventListener('visibilitychange',()=>{hold('hide',document.hidden);if(document.hidden)flush()});addEventListener('pagehide',flush);
 if(ok)try{const E=B.EVENT_NAME,P=B.platform;cg.muted=P.isAudioEnabled===false;window.__touch=B.device.type!=='desktop';
  P.on(E.AUDIO_STATE_CHANGED,v=>{cg.muted=!v;cg.onMute&&cg.onMute()});P.on(E.PAUSE_STATE_CHANGED,v=>hold('pause',!!v));
  B.advertisement.on(E.INTERSTITIAL_STATE_CHANGED,v=>hold('ad',v==='opened'))}catch(e){}

 window.__ready=()=>{say(1);$('cov').classList.add('off');setTimeout(()=>$('cov').remove(),900);if(want)$(want).click();requestAnimationFrame(()=>requestAnimationFrame(()=>{if(ok)try{B.platform.sendMessage('game_ready')}catch(e){}}));
  // the full models come while one plays; phones keep the light ones
  if(!window.__touch&&!matchMedia('(pointer:coarse)').matches)setTimeout(()=>get('models1.bin').then(b=>unpack(b,true)).then(M=>{window.MODELS=M;window.__fullReady=true}).catch(()=>{}),2500)};
 await Promise.all([lib,models,code[1],code[2],fonts]);say(.54);await exec(code[1]);say(.58);await nap();await exec(code[2]);
})();
