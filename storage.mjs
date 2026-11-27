import {copy,validGame} from './engine.mjs';
export const SAVE_KEY='fruchtfusion-save-v1';
export function validSave(data) {
  return data?.version===1&&validGame(data.game)&&Number.isSafeInteger(data.best)&&data.best>=data.game.score&&data.best<=1e12&&typeof data.celebrated==='boolean';
}
export function load(storage) {
  try {const text=storage.getItem(SAVE_KEY);if(!text)return null;const data=JSON.parse(text);return validSave(data)?{version:1,game:copy(data.game),best:data.best,celebrated:data.celebrated}:null;}catch{return null;}
}
export function save(storage,game,best,celebrated) {
  const data={version:1,game:copy(game),best,celebrated};
  if(!validSave(data))return false;
  try{storage.setItem(SAVE_KEY,JSON.stringify(data));return true;}catch{return false;}
}
export function erase(storage){try{storage.removeItem(SAVE_KEY);return true;}catch{return false;}}
