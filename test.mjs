import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const page=readFileSync('index.html','utf8');
const parts=[...page.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)];
const context=vm.createContext({});
vm.runInContext(parts[0][1],context);
new vm.Script(parts[1][1]);
const {convert,spreadsheet}=context;

test('headings, accents and emphasis',()=>{
  assert.equal(convert('# **Caffè**').html,'<h1><strong>Caffè</strong></h1>');
});
test('raw HTML stays text',()=>{
  assert.equal(convert('<img src=x> &').html,'<p>&lt;img src=x&gt; &amp;</p>');
});
test('tables including escaped pipes',()=>{
  const data=convert('A | B\r\n:---|---:\r\na\\|b | 2');
  assert.equal(spreadsheet(data.tables),'A\tB\r\na|b\t2');
});
test('irregular rows stay visible',()=>{
  assert.match(convert('A|B\n---|---\n1|2|3').html,/<p>1\|2\|3<\/p>/);
});
test('mixed lists',()=>{
  assert.equal(convert('- a\n- b\n1. c').html,'<ul><li>a</li><li>b</li></ul>\n<ol><li>c</li></ol>');
});
test('code preserves symbols',()=>{
  assert.match(convert('```\n**x** <p>\n```').html,/\*\*x\*\* &lt;p&gt;/);
});
test('spreadsheet prefixes',()=>{
  assert.equal(spreadsheet([[[' =1+1','@test','+1','-2']]]),"'=1+1\t'@test\t'+1\t'-2");
});
test('empty input',()=>assert.equal(convert('  ').html,''));
