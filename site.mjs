export function openDialog(id){const d=document.getElementById(id);if(d&&!d.open)d.showModal();}
export function closeDialog(id){document.getElementById(id)?.close();}
for(const button of document.querySelectorAll('[data-open]'))button.addEventListener('click',()=>openDialog(button.dataset.open));
for(const dialog of document.querySelectorAll('dialog')){
  dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
  for(const button of dialog.querySelectorAll('[data-close]'))button.addEventListener('click',()=>dialog.close());
}
const publicUrl=document.querySelector('link[rel=canonical]').href;
const publicTitle=document.querySelector('meta[property="og:title"]').content;
const encode=encodeURIComponent;
const social={bluesky:`https://bsky.app/intent/compose?text=${encode(publicTitle+' '+publicUrl)}`,facebook:`https://www.facebook.com/sharer/sharer.php?u=${encode(publicUrl)}`,telegram:`https://t.me/share/url?url=${encode(publicUrl)}&text=${encode(publicTitle)}`,whatsapp:`https://wa.me/?text=${encode(publicTitle+' '+publicUrl)}`,x:`https://x.com/intent/post?url=${encode(publicUrl)}&text=${encode(publicTitle)}`};
for(const a of document.querySelectorAll('[data-share]'))a.href=social[a.dataset.share];
document.getElementById('share-email').href=`mailto:?subject=${encode(publicTitle)}&body=${encode(publicTitle+'\n\n'+publicUrl)}`;
const shareUrl=document.getElementById('share-url'),status=document.getElementById('share-status');shareUrl.value=publicUrl;
shareUrl.addEventListener('click',()=>shareUrl.select());
document.getElementById('share-copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(publicUrl);status.textContent='Link kopiert!';}catch{shareUrl.focus();shareUrl.select();status.textContent='Bitte den markierten Link mit der Kopierfunktion Deines Geräts kopieren.';}});
document.getElementById('share-device').addEventListener('click',async()=>{if(!navigator.share){status.textContent='Dein Browser bietet kein Geräte-Teilen an. Du kannst den Link kopieren oder einen Dienst auswählen.';return;}try{await navigator.share({title:publicTitle,url:publicUrl});status.textContent='Teilen-Menü geschlossen.';}catch(e){if(e.name!=='AbortError')status.textContent='Das Geräte-Teilen ist gerade nicht möglich. Der Link bleibt zum Kopieren bereit.';}});
