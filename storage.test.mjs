import test from 'node:test';import assert from 'node:assert/strict';
import {newGame} from './engine.mjs';import {load,save,erase,SAVE_KEY} from './storage.mjs';
function storage(){const values=new Map();return {getItem:k=>values.get(k)||null,setItem:(k,v)=>values.set(k,v),removeItem:k=>values.delete(k),values};}
test('one opt-in save round-trips without identity or other storage keys',()=>{const s=storage(),game=newGame(()=>0);assert.equal(save(s,game,0,false),true);assert.deepEqual(load(s).game,game);assert.deepEqual([...s.values.keys()],[SAVE_KEY]);assert.equal(erase(s),true);assert.equal(load(s),null);});
test('invalid or tampered board is discarded',()=>{const s=storage();for(const patch of [{score:-1},{cells:Array(16).fill({id:1,value:2})},{nextId:1}]){s.setItem(SAVE_KEY,JSON.stringify({version:1,game:{...newGame(()=>0),...patch},best:0,celebrated:false}));assert.equal(load(s),null);}});
test('unavailable storage never breaks the game',()=>{const s={getItem(){throw Error();},setItem(){throw Error();},removeItem(){throw Error();}};assert.equal(load(s),null);assert.equal(save(s,newGame(()=>0),0,false),false);assert.equal(erase(s),false);});
