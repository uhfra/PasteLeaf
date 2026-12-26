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
test('ordered lists preserve the first number',()=>{
  assert.equal(convert('7. Review\n8. Publish').html,'<ol start="7"><li>Review</li><li>Publish</li></ol>');
  assert.equal(convert('01. First\n7. Still second').html,'<ol><li>First</li><li>Still second</li></ol>');
  assert.equal(convert('0. Zero').html,'<ol start="0"><li>Zero</li></ol>');
});
test('ordered list markers fit within nine digits',()=>{
  assert.equal(convert('999999999. Last').html,'<ol start="999999999"><li>Last</li></ol>');
  assert.equal(convert('1000000000. Text').html,'<p>1000000000. Text</p>');
});
test('ordinary bullets have no start attribute',()=>{
  assert.equal(convert('- Review\n+ Publish').html,'<ul><li>Review</li><li>Publish</li></ul>');
});
test('code preserves symbols',()=>{
  assert.match(convert('```\n**x** <p>\n```').html,/\*\*x\*\* &lt;p&gt;/);
});
test('spreadsheet prefixes',()=>{
  assert.equal(spreadsheet([[[' =1+1','@test','+1','-2']]]),"'=1+1\t'@test\t'+1\t'-2");
});
test('empty input',()=>assert.equal(convert('  ').html,''));

function tableUI(writeText){
  const elements=Object.fromEntries([...page.matchAll(/id="([^"]+)"/g)].map(([,id])=>[id,{}]));
  elements.source.value=page.match(/<textarea[^>]*>([\s\S]*?)<\/textarea>/)[1];
  const ui=vm.createContext({
    document:{getElementById:id=>elements[id]},
    navigator:{clipboard:{writeText}}
  });
  for(const part of parts) vm.runInContext(part[1],ui);
  return elements;
}
test('Copy tables copies only the sample table and follows edits',async()=>{
  const writes=[];
  const {source,copyTables,tsv}=tableUI(text=>writes.push(text));
  await copyTables.onclick();
  assert.equal(writes[0],'Method\tTime\tRecall\r\nReading\t15 min\t6 / 10\r\nFlashcards\t15 min\t8 / 10');
  source.value='Prose only';
  source.oninput();
  assert.equal(copyTables.disabled,true);
  assert.equal(tsv.disabled,true);
  source.value='A|B\n---|---\n=1+1|+2\n\nParagraph\n\nC|D\n---|---\n@x|-3';
  source.oninput();
  assert.equal(copyTables.disabled,false);
  await copyTables.onclick();
  assert.equal(writes[1],"A\tB\r\n'=1+1\t'+2\r\n\r\nC\tD\r\n'@x\t'-3");
});
test('Copy tables reports clipboard denial and offers the TSV download',async()=>{
  const {copyTables,status}=tableUI(async()=>{throw new Error('denied')});
  await copyTables.onclick();
  assert.match(status.textContent,/Clipboard unavailable.*Save tables/);
});
