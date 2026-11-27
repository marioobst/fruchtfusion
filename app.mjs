import {newGame,move,copy,highest,canMove,TARGET} from './engine.mjs';
import {fruit,fruitSvg,FRUITS} from './fruits.mjs';
import {load,save,erase} from './storage.mjs';
import {openDialog,closeDialog} from './site.mjs';
const $=id=>document.getElementById(id),format=n=>n.toLocaleString('de-DE');
let storage;try{storage=window.localStorage;}catch{storage=null;}
const restored=load(storage);
let game=restored?.game||newGame(),best=restored?.best||0,celebrated=restored?.celebrated||false,remember=!!restored;
let undo=null,busy=false,queued=null,animationTimer=0,soundOn=false,audio=null;
const systemMotion=window.matchMedia('(prefers-reduced-motion: reduce)');let reduceMotion=systemMotion.matches,motionOverride=false;
const board=$('board'),layer=$('tiles'),announce=$('announcement');let step=0,cell=0;
$('remember').checked=remember;$('reduce-motion').checked=reduceMotion;
function motion(){document.body.classList.toggle('reduced-motion',reduceMotion);}
motion();systemMotion.addEventListener('change',e=>{if(!motionOverride){reduceMotion=e.matches;$('reduce-motion').checked=reduceMotion;motion();}});
function persist(){if(remember&&!save(storage,game,best,celebrated)){$('settings-status').textContent='Dein Browser verhindert gerade das Speichern. Die Runde bleibt spielbar; die nächste Änderung versucht es erneut.';}}
function tone(merge=false){if(!soundOn)return;try{if(!audio)audio=new (window.AudioContext||window.webkitAudioContext)();if(audio.state==='suspended')audio.resume().catch(()=>{});const time=audio.currentTime;for(let i=0;i<(merge?2:1);i++){const oscillator=audio.createOscillator(),gain=audio.createGain();oscillator.type='sine';oscillator.frequency.setValueAtTime((merge?523.25:392)*(i?1.25:1),time+i*.06);gain.gain.setValueAtTime(0,time+i*.06);gain.gain.linearRampToValueAtTime(.035,time+i*.06+.015);gain.gain.exponentialRampToValueAtTime(.001,time+i*.06+.16);oscillator.connect(gain);gain.connect(audio.destination);oscillator.start(time+i*.06);oscillator.stop(time+i*.06+.18);}}catch{}}
function updateHud(){
  $('score').textContent=format(game.score);$('best').textContent=format(best);$('moves').textContent=format(game.moves);
  $('undo').disabled=!undo||busy;$('result-undo').hidden=!undo;
  $('highest-label').textContent='Deine größte Frucht: '+fruit(highest(game)).name;
  $('save-shortcut').textContent=remember?'Fortschritt wird gemerkt':'Fortschritt merken?';
  $('best-label').title=remember?'Bestwert auf diesem Gerät':'Bestwert in dieser Sitzung';
  for(const item of document.querySelectorAll('[data-fruit-value]'))item.classList.toggle('unlocked',Number(item.dataset.fruitValue)<=highest(game));
}
function position(element,index){element.style.transform=`translate(${index%4*step}px,${Math.floor(index/4)*step}px)`;}
function drawTiles(result){
  layer.replaceChildren();
  game.cells.forEach((tile,index)=>{if(!tile)return;const f=fruit(tile.value),element=document.createElement('div');element.className='tile';element.dataset.id=tile.id;element.style.background=f.background;element.style.color=f.color;element.style.width=cell+'px';element.style.height=cell+'px';position(element,index);element.innerHTML=fruitSvg(tile.value,'tile'+tile.id)+`<span class="tile-value">${format(tile.value)}</span>`;
    if(result?.merged.includes(tile.id))element.classList.add('merged');else if(result?.spawned?.id===tile.id)element.classList.add('born');layer.append(element);
  });updateHud();
}
function layout(){const width=layer.getBoundingClientRect().width;const gap=width<340?7:10;cell=(width-gap*3)/4;step=cell+gap;board.style.setProperty('--gap',gap+'px');drawTiles();}
new ResizeObserver(layout).observe(layer);
function readBoard(){return Array.from({length:4},(_,row)=>`Reihe ${row+1}: ${game.cells.slice(row*4,row*4+4).map(tile=>tile?fruit(tile.value).name+' '+tile.value:'leer').join(', ')}.`).join(' ');}
function settleResult(){
  if(highest(game)>=TARGET&&!celebrated){celebrated=true;persist();$('result-title').textContent='Melonenmoment!';$('result-eyebrow').textContent='2048 · EIN FRUCHTIGER ERFOLG';$('result-description').textContent=`Du hast die Wassermelone erreicht! ${format(game.score)} Punkte in ${format(game.moves)} Zügen. Wenn Du magst, wächst Deine Runde weiter.`;$('result-fruit').innerHTML=fruitSvg(2048,'result');$('result-continue').hidden=false;openDialog('result-dialog');}
  else if(!canMove(game)){$('result-title').textContent='Der Korb ist voll.';$('result-eyebrow').textContent='JEDE RUNDE HAT IHRE ERNTE';$('result-description').textContent=`${format(game.score)} Punkte gesammelt. Es gibt keinen freien Zug mehr.${undo?' Mit „Ein Zug zurück“ kannst Du den letzten Zug noch einmal überdenken.':''}`;$('result-fruit').innerHTML=fruitSvg(highest(game),'result');$('result-continue').hidden=true;openDialog('result-dialog');}
}
function perform(direction){
  if(document.querySelector('dialog[open]'))return;
  if(busy){queued=direction;return;}
  const before=copy(game),result=move(game,direction);
  if(!result.changed){$('board-hint').textContent='Hier bewegt sich nichts. Probier eine andere Richtung.';announce.textContent='Kein gültiger Zug. Punkte und Spielfeld bleiben gleich.';settleResult();return;}
  undo={game:before,celebrated};game=result.game;best=Math.max(best,game.score);busy=true;
  $('board-hint').textContent=result.gained?`Fruchtig! ${format(result.gained)} Punkte dazu.`:'Ein frischer Zug. Eine neue Frucht.';
  announce.textContent=`Zug ${game.moves}. ${result.gained?result.gained+' Punkte dazu. ':''}${game.score} Punkte. Größte Frucht: ${fruit(highest(game)).name} ${highest(game)}.`;
  $('score-gain').textContent=result.gained?'+'+format(result.gained):'';$('score-gain').classList.toggle('visible',!!result.gained);
  tone(result.gained>0);persist();updateHud();
  const finish=()=>{busy=false;drawTiles(result);settleResult();const pending=queued;queued=null;if(pending&&!document.querySelector('dialog[open]'))perform(pending);};
  if(reduceMotion){finish();return;}
  for(const transition of result.transitions){const element=layer.querySelector(`[data-id="${transition.id}"]`);if(element){position(element,transition.to);if(transition.consumed)element.classList.add('consumed');}}
  animationTimer=setTimeout(finish,165);
}
function resetRound(){clearTimeout(animationTimer);busy=false;queued=null;undo=null;game=newGame();celebrated=false;closeDialog('result-dialog');closeDialog('restart-dialog');$('board-hint').textContent='Zwei gleiche Früchte. Ein frischer Anfang.';$('score-gain').textContent='';drawTiles();persist();announce.textContent='Neue Runde mit zwei Früchten gestartet.';board.focus({preventScroll:true});}
function undoMove(){if(!undo||busy)return;game=copy(undo.game);celebrated=undo.celebrated;undo=null;queued=null;closeDialog('result-dialog');drawTiles();persist();$('board-hint').textContent='Ein Zug zurück. Jetzt gehört die nächste Idee Dir.';announce.textContent='Letzter Zug zurückgenommen. '+game.score+' Punkte. '+readBoard();board.focus({preventScroll:true});}
for(const button of document.querySelectorAll('[data-direction]'))button.addEventListener('click',()=>{perform(button.dataset.direction);board.focus({preventScroll:true});});
$('undo').addEventListener('click',undoMove);$('result-undo').addEventListener('click',undoMove);
$('new-round').addEventListener('click',()=>game.moves?openDialog('restart-dialog'):resetRound());$('restart-confirm').addEventListener('click',resetRound);$('result-new').addEventListener('click',resetRound);
$('result-continue').addEventListener('click',()=>{closeDialog('result-dialog');board.focus({preventScroll:true});});
$('read-board').addEventListener('click',()=>{announce.textContent=readBoard();});
const directionKeys={ArrowUp:'up',w:'up',W:'up',ArrowLeft:'left',a:'left',A:'left',ArrowDown:'down',s:'down',S:'down',ArrowRight:'right',d:'right',D:'right'};
board.addEventListener('keydown',e=>{if(directionKeys[e.key]&&!e.repeat){e.preventDefault();perform(directionKeys[e.key]);}});
let pointer=null;
board.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button>0)return;pointer={id:e.pointerId,x:e.clientX,y:e.clientY};board.setPointerCapture(e.pointerId);});
board.addEventListener('pointerup',e=>{if(!pointer||pointer.id!==e.pointerId)return;const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y;pointer=null;if(Math.max(Math.abs(dx),Math.abs(dy))<Math.max(22,board.clientWidth*.055))return;perform(Math.abs(dx)>Math.abs(dy)?dx>0?'right':'left':dy>0?'down':'up');board.focus({preventScroll:true});});
board.addEventListener('pointercancel',()=>{pointer=null;});
$('sound-toggle').addEventListener('click',()=>{soundOn=!soundOn;$('sound-toggle').setAttribute('aria-pressed',String(soundOn));$('sound-toggle').setAttribute('aria-label',soundOn?'Ton ausschalten':'Ton einschalten');$('sound-label').textContent=soundOn?'Ton an':'Ton aus';if(soundOn)tone(true);});
$('remember').addEventListener('change',()=>{if($('remember').checked){remember=save(storage,game,best,celebrated);$('remember').checked=remember;$('settings-status').textContent=remember?'Runde und Bestwert werden ab jetzt auf diesem Gerät gemerkt.':'Dein Browser lässt das Speichern nicht zu. Du kannst ohne Speicherung weiterspielen.';}else{if(erase(storage)){remember=false;$('settings-status').textContent='Speicherung ausgeschaltet. Der Eintrag wurde vom Gerät entfernt.';}else{$('remember').checked=true;$('settings-status').textContent='Der Browser verhindert gerade das Löschen. Bitte entferne die Website-Daten über die Browser-Einstellungen.';}}updateHud();});
$('erase-save').addEventListener('click',()=>{if(erase(storage)){remember=false;$('remember').checked=false;best=game.score;updateHud();$('settings-status').textContent='Gespeicherter Fortschritt gelöscht. Deine laufende Runde bleibt spielbar.';}else $('settings-status').textContent='Der Browser verhindert gerade das Löschen. Bitte nutze seine Website-Datenverwaltung.';});
$('reduce-motion').addEventListener('change',()=>{motionOverride=true;reduceMotion=$('reduce-motion').checked;motion();});
window.addEventListener('pagehide',()=>{clearTimeout(animationTimer);queued=null;busy=false;pointer=null;if(!remember){game=newGame();best=0;celebrated=false;undo=null;drawTiles();}soundOn=false;$('sound-toggle').setAttribute('aria-pressed','false');$('sound-toggle').setAttribute('aria-label','Ton einschalten');$('sound-label').textContent='Ton aus';audio?.close().catch(()=>{});audio=null;});
window.addEventListener('pageshow',e=>{if(e.persisted){layout();updateHud();}});
layout();updateHud();if(!canMove(game))settleResult();
