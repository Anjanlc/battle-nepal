window.__lang='en'; // English unless the player's own language is Nepali
/* Connects the game to the CrazyGames SDK, then starts it. Without the SDK the game still runs. */
(async()=>{
 const add=s=>new Promise((y,n)=>{const e=document.createElement('script');e.src=s;e.onload=y;e.onerror=n;document.body.append(e)});
 try{
  const K=window.CrazyGames.SDK;await Promise.race([K.init(),new Promise((_,n)=>setTimeout(n,4000))]);
  if(K.environment==='crazygames'||K.environment==='local'){
   const type=K.user&&K.user.systemInfo&&K.user.systemInfo.device&&K.user.systemInfo.device.type;if(type)window.__touch=type!=='desktop';
   const loc=K.user&&K.user.systemInfo&&K.user.systemInfo.locale;if(/^ne/i.test(loc||''))window.__lang='ne';
   const cg=window.__cg={game:K.game,muted:!!(K.game.settings&&K.game.settings.muteAudio)};
   try{K.data.getItem('himal-heat-1');cg.data=K.data}catch(e){}
   try{K.game.addSettingsChangeListener(s=>{cg.muted=!!s.muteAudio;cg.onMute&&cg.onMute()})}catch(e){}
   try{K.game.loadingStart()}catch(e){}
  }
 }catch(e){}
 try{await Promise.race([Promise.all([document.fonts.load('700 40px Khand','अ१'),document.fonts.load('700 40px "Barlow Condensed"','A')]),new Promise(r=>setTimeout(r,3000))])}catch(e){}
 for(const s of['three.min.js','models.js','animals.js','art.js','voice.js','music.js','lang.js','game.js'])await add(s);
 try{window.__cg&&window.__cg.game.loadingStop()}catch(e){}
})();
