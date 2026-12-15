// Optional tests. Run "node --test test.js" in the project directory.
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {readCSV, summarize, groupBy, rank} = require('./analysis.js');
const header = 'Campaign,Spend,Impressions,Clicks,Conversions\n';
const sample = fs.readFileSync(__dirname + '/sample.csv','utf8').trim();
const rows = readCSV(sample);

test('the downloadable example matches the offline dashboard', () => {
  const embedded = fs.readFileSync(__dirname + '/sample.js','utf8').split('`')[1];
  assert.equal(embedded.trim(),sample);
  assert.equal(rows.length,180);
  assert.equal(groupBy(rows,'date').length,30);
  assert.equal(groupBy(rows,'platform').length,4);
});
test('all metrics use totals and spend is summed in cents', () => {
  const r = summarize(rows);
  assert.deepEqual([r.spend,r.impressions,r.clicks,r.conversions,r.revenue],[12840,830000,21170,840,26296]);
  assert.deepEqual([r.ctr,r.cpc,r.cpa,r.roi].map(n=>n.toFixed(2)),['2.55','0.61','15.29','104.80']);
  const small = readCSV(header+'A,0.10,20,1,1\nA,0.20,180,19,9');
  assert.equal(groupBy(small,'name')[0].spend,0.3);
  assert.equal(summarize(small).ctr,10);
});
test('ranks by cost per conversion', () => {
  const r = rank(groupBy(rows,'name'));
  assert.equal(r.best[0].name,'Retargeting');
  assert.equal(r.worst[0].name,'Display Ads');
});
test('quoted names, escaped quotes, reordered columns and currency', () => {
  const [r] = readCSV('\uFEFFClicks,Campaign Name,Ad Spend,Conversions,Impressions\r\n5,"Sale, ""A""","$1,000.50",2,100');
  assert.equal(r.name,'Sale, "A"');
  assert.equal(summarize([r]).spend,1000.50);
});
test('zero denominators and no-conversion spend', () => {
  const list = groupBy(readCSV(header+'A,0,0,0,0\nB,25,10,0,0\nC,10,20,2,1'),'name');
  assert.equal(list[0].ctr,null);
  assert.equal(list[1].cpc,null);
  assert.equal(list[1].cpa,null);
  assert.equal(rank(list).worst[0].name,'B');
  assert.equal(rank(list).best[0].name,'C');
  assert.equal(rank(list.slice(0,2)).best.length,0);
});
test('handles a single campaign and ties', () => {
  const list = groupBy(readCSV(header+'A,30,10,4,2\nB,15,10,1,1'),'name');
  assert.equal(rank(list).worst.length,0);
  assert.equal(rank([list[0]]).best.length,0);
});
test('rejects incomplete rows, missing columns, invalid numbers, dates and quotes', () => {
  for (const bad of ['',header,'Campaign,Clicks\na,1',header+'A,1,2,3',header+'A,-5,1,1,1',
    header+'A,3,1.5,2,3',header+'A,3,1,,0',header+'A,3,1,1,abc',header+'"A,3,1,1,1',
    'Date,'+header+'2026-02-30,A,1,1,1,1','Spend,'+header+'1,A,1,1,1,1']) {
    assert.throws(()=>readCSV(bad));
  }
});
