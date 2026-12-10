import test from 'node:test';import assert from 'node:assert/strict';import {validateNavigation} from './prepare-navigation.mjs';
const item={locale:'de',slug:'navigation',settings:{header:[{target:'solutions',label:'Lösungen'}],footer:[{target:'about',label:'Über uns'}],products:['crm','commerce'],tagline:'Digital',showGithub:true}};
test('preserves selected product order',()=>assert.deepEqual(validateNavigation({schemaVersion:1,items:[item]})['de/navigation'].products,['crm','commerce']));
test('rejects duplicate or unsafe links',()=>{assert.throws(()=>validateNavigation({schemaVersion:1,items:[item,item]}));assert.throws(()=>validateNavigation({schemaVersion:1,items:[{...item,settings:{...item.settings,header:[{target:'javascript:alert(1)',label:'Bad'}]}}]}))});
test('rejects unknown products',()=>assert.throws(()=>validateNavigation({schemaVersion:1,items:[{...item,settings:{...item.settings,products:['unknown']}}]})));
