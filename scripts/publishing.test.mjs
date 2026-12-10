import test from 'node:test';
import assert from 'node:assert/strict';
import {validateSnapshot} from './prepare-cms.mjs';
const items=['en','de','fr'].flatMap(locale=>['commerce','shopware','crm','workspace','helpdesk','connect'].map(slug=>({locale,slug,title:'Title '+slug,description:'Published '+locale})));
test('accepts complete snapshot',()=>assert.equal(Object.keys(validateSnapshot({schemaVersion:1,items})).length,18));
test('rejects missing publication',()=>assert.throws(()=>validateSnapshot({schemaVersion:1,items:items.slice(1)}),/Missing/));
test('rejects duplicates',()=>assert.throws(()=>validateSnapshot({schemaVersion:1,items:[...items,items[0]]}),/Duplicate/));
test('rejects unsupported routes',()=>assert.throws(()=>validateSnapshot({schemaVersion:1,items:[...items,{...items[0],slug:'unknown'}]}),/unsupported/));
test('rejects invalid text',()=>assert.throws(()=>validateSnapshot({schemaVersion:1,items:[{...items[0],title:''}]}),/Invalid/));
