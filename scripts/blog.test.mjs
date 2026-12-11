import test from 'node:test';import assert from 'node:assert/strict';import {applyBlog} from './prepare-blog.mjs';
const a={title:'Title',intro:'Intro',sections:[['A','B'],['C','D'],['E','F']]};
const base=[{slug:'existing',category:'architecture',source:'https://example.invalid',en:a,de:a,fr:a}];
const items=['en','de','fr'].map(locale=>({locale,slug:'new-note',settings:{...a,category:'delivery'}}));
test('new complete article and existing overrides',()=>{const out=applyBlog(base,{schemaVersion:1,items:[...items,{locale:'en',slug:'existing',settings:{...a,title:'Changed'}}]});assert.equal(out.length,2);assert.equal(out[0].en.title,'Changed');assert.equal(base[0].en.title,'Title');assert.equal(out[1].category,'delivery')});
test('reject incomplete translations, duplicates, unsafe slug and category mismatch',()=>{for(const bad of [items.slice(0,2),[...items,items[0]],items.map(x=>({...x,slug:'../x'})),[...items.slice(0,2),{...items[2],settings:{...a,category:'integration'}}]])assert.throws(()=>applyBlog(base,{schemaVersion:1,items:bad}))});
