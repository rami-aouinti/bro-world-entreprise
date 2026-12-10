import test from 'node:test';import assert from 'node:assert/strict';import {validatePages} from './prepare-pages.mjs';
const item={locale:'de',slug:'home',settings:{title:'Title',description:'Description',ctaLabel:'Go',ctaTarget:'solutions',seoTitle:'',seoDescription:''}};
test('accepts sparse published overrides',()=>assert.equal(validatePages({schemaVersion:1,items:[item]})['de/home'].title,'Title'));
test('rejects unknown pages, duplicates and unsafe links',()=>{assert.throws(()=>validatePages({schemaVersion:1,items:[{...item,slug:'../x'}]}));assert.throws(()=>validatePages({schemaVersion:1,items:[item,item]}));assert.throws(()=>validatePages({schemaVersion:1,items:[{...item,settings:{...item.settings,ctaTarget:'javascript:alert(1)'}}]}))});
