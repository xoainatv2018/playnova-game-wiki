const $=s=>document.querySelector(s)
for(const b of document.querySelectorAll('.row button'))b.onclick=()=>{
 $('.row [aria-pressed=true]').setAttribute('aria-pressed','false')
 b.setAttribute('aria-pressed','true')
 for(const a of document.querySelectorAll('.card'))a.hidden=b.textContent!='All'&&a.dataset.type!=b.textContent
}
if($('.daily')){
 const id=Number($('.daily').dataset.id),day=Math.floor(Date.now()/86400000),date=new Date(day*86400000).toISOString().slice(0,10)
 const unit=['moves','seconds','matches','seconds','moves','seconds'][id]
 const n=day%5+1,goal=[`Clear level ${n} in the fewest moves.`,`Survive ${60*n} seconds without reviving.`,`Make ${n+3} matches in one game.`,`Survive ${60*n} seconds focusing on one weapon.`,`Solve level ${n} in the fewest moves.`,`Survive ${60*n} seconds without using your ultimate.`][id]
 const key='nova-'+id+'-'+date,msg=$('[role=status]'),share=$('#share')
 let best=0
 try{best=Number(localStorage.getItem(key))}catch{}
 $('#date').textContent='Daily challenge · '+date+' UTC'
 $('#goal').textContent=goal
 $('#unit').textContent='Your result in '+unit
 function show(){share.disabled=!best;msg.textContent=best?'Best today · '+best+' '+unit:''}
 show()
 const expired=()=>{if(Math.floor(Date.now()/86400000)!=day){msg.textContent='New challenge available. Reload to play.';return true}}
 $('form').onsubmit=e=>{
 e.preventDefault()
 if(expired())return
 const v=$('#score').valueAsNumber
 best=best?(unit=='moves'?Math.min:Math.max)(best,v):v
 show()
 try{localStorage.setItem(key,best)}catch{msg.textContent+=' (session only)'}
 }
 share.onclick=async()=>{
 if(expired())return
 const text=$('h1').textContent+' · '+date+' UTC · '+goal+' My result: '+best+' '+unit+'. Can you beat it? '+$('link[rel=canonical]').href
 try{if(navigator.share)return await navigator.share({text})}catch(e){if(e.name=='AbortError')return}
 try{await navigator.clipboard.writeText(text);msg.textContent='Challenge copied!'}catch{msg.textContent=text;msg.style.overflowWrap='anywhere'}
 }
}
