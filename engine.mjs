// Original implementation of the familiar 2048 rules; no upstream code copied.
export const SIZE = 4;
export const TARGET = 2048;
export const DIRECTIONS = ['up','right','down','left'];
export function copy(game) {
  return {...game,cells:game.cells.map(tile=>tile?{...tile}:null)};
}
export function highest(game) {return Math.max(0,...game.cells.map(t=>t?.value||0));}
export function spawn(game,random=Math.random) {
  const spaces=game.cells.map((t,i)=>t?null:i).filter(i=>i!==null);
  if(!spaces.length)return null;
  const index=spaces[Math.min(spaces.length-1,Math.floor(random()*spaces.length))];
  const tile={id:game.nextId++,value:random()<.9?2:4};
  game.cells[index]=tile;
  return {index,id:tile.id};
}
export function newGame(random=Math.random) {
  const game={cells:Array(16).fill(null),score:0,moves:0,nextId:1};
  spawn(game,random);spawn(game,random);return game;
}
function lineIndices(direction,line) {
  return Array.from({length:4},(_,n)=>direction==='left'?line*4+n:direction==='right'?line*4+3-n:direction==='up'?n*4+line:(3-n)*4+line);
}
export function move(game,direction,random=Math.random) {
  if(!DIRECTIONS.includes(direction))throw new TypeError('Unknown direction');
  const next=copy(game),transitions=[],merged=[];
  next.cells.fill(null);let gained=0;
  for(let line=0;line<4;line++){
    const indices=lineIndices(direction,line);
    const tiles=indices.filter(i=>game.cells[i]).map(i=>({tile:game.cells[i],from:i}));
    let output=0;
    for(let i=0;i<tiles.length;i++){
      const current=tiles[i],destination=indices[output++];
      if(tiles[i+1]?.tile.value===current.tile.value){
        const other=tiles[++i];const tile={id:next.nextId++,value:current.tile.value*2};
        next.cells[destination]=tile;gained+=tile.value;merged.push(tile.id);
        transitions.push({id:current.tile.id,from:current.from,to:destination,consumed:true},{id:other.tile.id,from:other.from,to:destination,consumed:true});
      }else{
        next.cells[destination]={...current.tile};
        transitions.push({id:current.tile.id,from:current.from,to:destination,consumed:false});
      }
    }
  }
  const changed=next.cells.some((t,i)=>(t?.value||0)!==(game.cells[i]?.value||0));
  if(!changed)return {game,changed:false,gained:0,transitions:[],merged:[],spawned:null};
  next.score+=gained;next.moves++;const spawned=spawn(next,random);
  return {game:next,changed:true,gained,transitions,merged,spawned};
}
export function canMove(game) {
  if(game.cells.some(t=>!t))return true;
  return game.cells.some((t,i)=>(i%4<3&&t.value===game.cells[i+1].value)||(i<12&&t.value===game.cells[i+4].value));
}
export function validGame(game) {
  if(!game||!Array.isArray(game.cells)||game.cells.length!==16)return false;
  if(!Number.isSafeInteger(game.score)||game.score<0||game.score>1e12||!Number.isSafeInteger(game.moves)||game.moves<0||game.moves>1e9)return false;
  if(!Number.isSafeInteger(game.nextId)||game.nextId<1||game.nextId>1e10)return false;
  const tiles=game.cells.filter(t=>t!==null);
  if(tiles.length<2||new Set(tiles.map(t=>t?.id)).size!==tiles.length)return false;
  return tiles.every(t=>t&&typeof t==='object'&&Number.isInteger(t.id)&&t.id>0&&t.id<game.nextId&&Number.isSafeInteger(t.value)&&Number.isInteger(Math.log2(t.value))&&t.value>=2&&t.value<=2**40);
}
