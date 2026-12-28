import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';
const load=filename=>readFile(new URL('../'+filename,import.meta.url),'utf8');
const sources=await Promise.all(['vendor/opencc.js','vendor/opencc-s2t.js','locale.js'].map(load));
function setup(saved){const document={title:'设置 · Little Trail',documentElement:{},body:{nodeType:1,closest:()=>null,querySelectorAll:()=>[],getAttribute:()=>null},createTreeWalker:()=>({nextNode:()=>null})};const env={document,NodeFilter:{SHOW_TEXT:4},MutationObserver:class{observe(){}},localStorage:{getItem(){return saved}}};env.window=env;vm.createContext(env);for(const s of sources)vm.runInContext(s,env);return env;}
test('defaults to simplified and converts existing traditional interface labels',()=>{const s=setup(null);assert.equal(s.document.documentElement.lang,'zh-CN');assert.equal(s.LittleTrailLocale.translate('離線風險手冊'),'离线风险手册');});
test('traditional language uses a valid offline simplified-to-traditional dictionary',()=>{const s=setup('zh-HK');assert.equal(s.document.documentElement.lang,'zh-HK');assert.equal(s.LittleTrailLocale.translate('设置'),'設定');assert.equal(s.LittleTrailLocale.translate('离线风险手册'),'離線風險手冊');assert.equal(s.LittleTrailLocale.translate('繁體中文'),'繁體中文');});
test('English translates navigation and new handbook without inventing missing translations',()=>{const s=setup('en');assert.equal(s.document.documentElement.lang,'en');assert.equal(s.LittleTrailLocale.translate('首頁'),'Home');assert.equal(s.LittleTrailLocale.translate('离线风险手册'),'Offline handbook');assert.equal(s.LittleTrailLocale.translate('内容待补充'),'Content pending');assert.equal(s.LittleTrailLocale.translate('尚未翻译的文字'),'尚未翻译的文字');});
