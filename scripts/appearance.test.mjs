import test from 'node:test';import assert from 'node:assert/strict';import {validateAppearance} from './prepare-appearance.mjs';
const settings={"primary":"#185bd0","secondary":"#007d83","darkPrimary":"#8ab7ff","darkSecondary":"#76e2d4","radius":12,"font":"system","brand":"BRO WORLD"};
test('accepts known palette',()=>assert.deepEqual(validateAppearance({schemaVersion:1,settings}),settings));
test('rejects CSS injection',()=>assert.throws(()=>validateAppearance({schemaVersion:1,settings:{...settings,primary:'red;display:none'}})));
test('rejects unknown font and radius',()=>{assert.throws(()=>validateAppearance({schemaVersion:1,settings:{...settings,font:'url(x)'}}));assert.throws(()=>validateAppearance({schemaVersion:1,settings:{...settings,radius:100}}))});
