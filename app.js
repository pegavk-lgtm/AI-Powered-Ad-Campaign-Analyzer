// Page controls and formatting
const $ = selector => document.querySelector(selector);
const icons = {
  platforms:'M4 20V10h3v10z M11 20V4h3v16z M18 20v-7h3v7z',
  filters:'M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  layers:'M2 7l10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5',
  bulb:'M9 18h6 M10 22h4 M9 15c0-3-4-3-4-7a7 7 0 0 1 14 0c0 4-4 4-4 7',
  download:'M12 3v12m-5-5 5 5 5-5 M4 15v5h16v-5',
  upload:'M12 15V3m-5 5 5-5 5 5 M4 15v5h16v-5',
  down:'M6 9l6 6 6-6', x:'M6 6l12 12M6 18 18 6',
  calendar:'M4 5h16v16H4z M4 10h16M8 3v4m8-4v4',
  info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M12 11v5m0-9v.2',
  search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M15 15l6 6',
  lock:'M5 10h14v11H5z M8 10V7a4 4 0 0 1 8 0v3',
  spend:'M12 2v20M17 6.5c-1-3-10-3-10 1.7 0 5 10 2.3 10 7.4 0 4.5-9 4.5-10 1.8',
  impressions:'M1.5 12q10.5-16 21 0-10.5 16-21 0 M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  clicks:'M8 8l13 5-5 2 5 5-1 1-5-5-2 5z M5 5 3 3m6 1V1M4 9H1m4 4-2 2M13 5l2-2',
  conversions:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0 M12 12h.1',
  sort:'M8 20V4l-4 4m12-4v16l4-4', rise:'M3 18l6-6 4 4 8-10m-7 0h7v7',
  fall:'M3 6l6 6 4-4 8 10m-7 0h7v-7'
};
const icon = name => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[name]}"/></svg>`;
document.querySelectorAll('[data-icon]').forEach(i => i.innerHTML = icon(i.dataset.icon));
const colors = ['#3268f5','#8960ed','#0cb59f','#ffa343','#ed668e','#58bbef','#59758d','#a7c53a'];
const accents = ['#2966f6','#8653ec','#059cca','#06ae89'];
const escapeHTML = text => String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const num = (value, digits=0) => value.toLocaleString('en-US',{minimumFractionDigits:digits,maximumFractionDigits:digits});
const compact = new Intl.NumberFormat('en-US',{notation:'compact',maximumFractionDigits:1});
function fmt(key, value) {
  if (value == null) return '—';
  if (key === 'ctr' || key === 'roi') return num(value,2) + '%';
  if (['spend','revenue','cpc','cpa'].includes(key)) return '$' + num(value,['spend','revenue'].includes(key) && Number.isInteger(value) ? 0 : 2);
  return num(value);
}
function dateLabel(day, year=false) {
  return new Date(day).toLocaleDateString('en-US',{month:'short',day:'numeric',year:year?'numeric':undefined,timeZone:'UTC'});
}

let data, days, campaigns, total, ranking, dates, dateFrom, dateTo, chartData;
let sortKey = 'spend', direction = -1;
const dimensions = {platform:'Platform', audience:'Audience', goal:'Goal'};
let selected = {}, platforms = [];
const filter = $('#filter'), plot = $('#plot');
const options = metrics.map(k => `<option value="${k}">${labels[k]}</option>`).join('');
$('#left').innerHTML = $('#right').innerHTML = options;
$('#right').value = 'conversions';
$('#measure').innerHTML = options + '<option value="ctr">CTR</option><option value="cpc">CPC</option><option value="cpa">Cost per conversion</option>';
function loadData(text, fileName) {
  const parsed = readCSV(text); // Do not replace the current report on invalid input.
  data = parsed;
  selected = {};
  sortKey = 'spend';
  direction = -1;
  keys = Object.keys(columns).filter(k => data[0].revenue !== undefined || !['revenue','roi'].includes(k));
  $('#extraFields').replaceChildren();
  for (const [key,label] of Object.entries(dimensions)) {
    if (data[0][key] === undefined) continue;
    const field = document.createElement('label');
    field.textContent = label;
    const select = document.createElement('select');
    select.id = key;
    select.add(new Option('All ' + label.toLowerCase() + 's',''));
    for (const value of new Set(data.map(r=>r[key]))) select.add(new Option(value,value));
    field.append(select);
    $('#extraFields').append(field);
  }
  $('#more').hidden = !$('#extraFields').children.length;
  dates = [...new Set(data.map(r => r.date).filter(Boolean))].sort();
  dateFrom = dates[0];
  dateTo = dates.at(-1);
  $('#dates').hidden = !dates.length;
  $('#source').textContent = fileName || 'Sample data';
  $('#source').title = fileName || 'Sample data';
  $('#reset').hidden = !fileName;
  $('#interval').value = 'Daily';
  filter.replaceChildren(new Option('All campaigns',''));
  for (const name of new Set(data.map(r => r.name))) filter.add(new Option(name,name));
  refresh();
}

function refresh() {
  const titles = {overview:'Campaign overview',campaigns:'Campaigns',insights:'Performance insights',platforms:'Platform comparison',trends:'Time series'};
  const tab = Object.hasOwn(titles,location.hash.slice(1)) ? location.hash.slice(1) : 'overview';
  document.querySelectorAll('nav a').forEach(a => {
    if (a.hash === '#' + tab) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  $('h1').textContent = titles[tab];
  $('#charts').hidden = !['overview','trends'].includes(tab);
  $('#charts').classList.toggle('wide',tab==='trends');
  $('#compare').hidden = !['campaigns','platforms'].includes(tab);
  $('#ideas').hidden = !['overview','insights'].includes(tab);
  $('#tableCard').hidden = !['overview','campaigns'].includes(tab);
  $('#breakdown').hidden = !['platforms','trends'].includes(tab);
  $('#search').value = '';
  const inRange = dates.length ? data.filter(r => r.date >= dateFrom && r.date <= dateTo) : data;
  if (dates.length) {
    const sameYear = dateFrom.slice(0,4) === dateTo.slice(0,4);
    $('#dates span').textContent = dateFrom === dateTo ? dateLabel(dateFrom,true) :
      dateLabel(dateFrom,!sameYear) + ' – ' + dateLabel(dateTo,true);
  }
  const selectedFields = Object.entries(selected);
  $('#chips').innerHTML = selectedFields.map(([key,value]) =>
    `<button data-field="${key}">${dimensions[key]} · ${escapeHTML(value)}<i>${icon('x')}</i></button>`).join('');
  const rows = inRange.filter(r => (!filter.value || r.name===filter.value) &&
    selectedFields.every(([key,value]) => r[key]===value));
  let message = '';
  if (tab==='platforms' && !data[0].platform) message = 'Include a Platform or Channel column to compare advertising channels.';
  if (tab==='trends' && !dates.length) message = 'Include a Date column in YYYY-MM-DD format to see changes over time.';
  if (!rows.length) message = 'No records match all selected filters. Try a wider date range or clear the filters.';
  $('#empty').hidden = !message;
  $('#results').hidden = !!message;
  $('#clear').hidden = !!rows.length;
  $('#empty h2').textContent = rows.length ? 'Additional column needed' : 'No matching data';
  $('#empty p').textContent = message;
  if (message) return;
  total = summarize(rows);
  campaigns = groupBy(rows,'name').sort((a,b) => b.spend-a.spend);
  campaigns.forEach((c,i) => c.color = colors[i % colors.length]);
  ranking = rank(campaigns);
  platforms = groupBy(rows,'platform').sort((a,b)=>b.spend-a.spend);
  platforms.forEach((p,i)=>p.color=colors[i%colors.length]);
  days = dates.length ? groupBy(rows,'date').sort((a,b) => a.name.localeCompare(b.name)) : [];
  $('#period').hidden = days.length < 2;
  renderStats();
  renderPlot();
  renderAllocation();
  renderTable();
  renderIdeas();
  renderBars();
  if (!$('#breakdown').hidden) renderBreakdown(tab);
}

function renderBreakdown(tab) {
  const trend = tab === 'trends';
  const records = trend ? days : platforms;
  $('#breakdown h2').textContent = trend ? 'Daily results' : 'Results by platform';
  $('#breakdown small').textContent = total.revenue === undefined ? 'Add Revenue for ROI' : 'ROI uses revenue less ad spend';
  $('#breakdown thead').innerHTML = '<tr><th>'+(trend?'Date':'Platform')+'</th>'+
    keys.slice(1).map(k=>'<th>'+columns[k]+'</th>').join('')+'</tr>';
  $('#breakdown tbody').innerHTML = [...records,{name:'Total',...total}].map(d =>
    '<tr><td>'+escapeHTML(d.name)+'</td>'+keys.slice(1).map(k=>'<td>'+fmt(k,d[k])+'</td>').join('')+'</tr>').join('');
}

// Curve with horizontal tangents at turns, keeping each segment inside its data range.
function curve(points) {
  let path = 'M' + points[0];
  for (let i=1; i<points.length; i++) {
    const [x,y] = points[i], [px,py] = points[i-1], dx=(x-px)*.36;
    path += ` C${px+dx} ${py} ${x-dx} ${y} ${x} ${y}`;
  }
  return path;
}
function area(id, points, color, floor) {
  const path = curve(points);
  return `<defs><linearGradient id="${id}" x2="0" y2="1">
    <stop stop-color="${color}" stop-opacity=".18"/><stop offset="1" stop-color="${color}" stop-opacity=".01"/>
    </linearGradient></defs>
    <path d="${path} V${floor} H${points[0][0]} Z" fill="url(#${id})"/>
    <path d="${path}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`;
}
function renderStats() {
  $('#summary').innerHTML = metrics.map((key,i) => {
    let chart = '';
    if (days.length > 1) {
      const values = days.map(d => d[key]), min = Math.min(...values), max = Math.max(...values);
      const points = values.map((v,n) => [2 + n*116/(days.length-1), 36 - (v-min)*32/(max-min || 1)]);
      chart = `<svg class="spark" viewBox="0 0 120 44" preserveAspectRatio="none" aria-hidden="true">${area(key,points,accents[i],44)}</svg>`;
    }
    return `<article class="stat" style="--accent:${accents[i]};--tint:${accents[i]}15">
      <div class="stat-label"><i>${icon(key)}</i>${i ? labels[key] : 'Total spend'}</div>
      <div class="row"><strong>${fmt(key,total[key])}</strong>${chart}</div></article>`;
  }).join('');
}
function weekly() {
  const monday = day => {
    const date = new Date(day);
    date.setUTCDate(date.getUTCDate() - (date.getUTCDay()+6)%7);
    return date.toISOString().slice(0,10);
  };
  const weeks = new Map();
  for (const day of days) {
    const key = monday(day.name);
    if (!weeks.has(key)) weeks.set(key,{name:key,spend:0,clicks:0,impressions:0,conversions:0});
    for (const metric of metrics) weeks.get(key)[metric] += day[metric];
  }
  return Array.from(weeks.values());
}
function scale(values) {
  const step = Math.max(...values,4)/4;
  const base = Math.pow(10, Math.floor(Math.log10(step)));
  return Math.ceil(step/base)*base*4;
}

function renderPlot() {
  if ($('#charts').hidden || $('#results').hidden || !data) return;
  const keys = [$('#left').value,$('#right').value];
  const isWeekly = days.length>1 && $('#interval').value === 'Weekly';
  chartData = days.length>1 ? (isWeekly ? weekly() : days) : campaigns;
  const lines = days.length>1 && chartData.length>1;
  $('#chartTitle').textContent = days.length>1 ? 'Performance trend' : 'Campaign comparison';
  const W = plot.clientWidth, H = plot.clientHeight;
  const left = W<500 ? 39 : 50, right = W<500 ? 30 : 42;
  const width = W-left-right, floor = H-30, height = floor-10;
  const size = chartData.length;
  const x = i => left + width*(lines ? i/(size-1) : (i+.5)/size);
  const maxima = keys.map(k => scale(chartData.map(d => d[k])));
  const y = (i,j) => floor - height*chartData[i][keys[j]]/maxima[j];
  const label = (x,y,text,anchor='middle') => `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="#718099" font-size="11.5">${escapeHTML(text)}</text>`;
  let svg = '';
  for (let tick=0;tick<=4;tick++) {
    const top = floor-height*tick/4;
    svg += `<path d="M${left} ${top}h${width}" stroke="#dfe5ef" stroke-dasharray="4 4"/>`;
    keys.forEach((k,j) => {
      const value = maxima[j]*tick/4;
      const text = (k==='spend'?'$':'') + (value>=1000?compact.format(value):num(value));
      svg += label(j ? W-right+9 : left-10,top+4,text,j?'start':'end');
    });
  }
  const tickCount = Math.min(size,Math.max(2,Math.floor(width/(days.length>1?74:105))+1));
  for (let i=0;i<tickCount;i++) {
    const index = Math.round(i*(size-1)/(tickCount-1 || 1));
    const name = chartData[index].name;
    const title = days.length>1 ? dateLabel(name) : (name.length>12 ? name.slice(0,10)+'…' : name);
    svg += label(x(index),H-4,title);
  }
  keys.forEach((k,j) => {
    const color = j ? '#09b49a' : '#3268f5';
    const pts = chartData.map((_,i) => [x(i),y(i,j)]);
    if (lines) svg += area('series'+j,pts,color,floor);
    else {
      const barWidth = Math.min(34,width/size*.33);
      pts.forEach(([px,py]) => svg += `<rect x="${px + (j?1:-barWidth-1)}" y="${py}" width="${barWidth}" height="${floor-py}" fill="${color}" rx="3"/>`);
    }
  });
  plot.innerHTML = `<svg aria-hidden="true">${svg}<g id="markers"></g></svg><div class="tip" hidden role="status"></div>`;
  const tip = $('.tip');
  let index = 0;
  function show(i) {
    index = Math.max(0,Math.min(size-1,i));
    const d = chartData[index];
    const title = days.length>1 ? (isWeekly?'Week of ':'') + dateLabel(d.name,true) : d.name;
    tip.hidden = false;
    tip.innerHTML = '<b>'+escapeHTML(title)+'</b>' + keys.map(k => '<br>'+labels[k] + ': ' + fmt(k,d[k])).join('');
    tip.style.left = Math.max(0,Math.min(x(index)+12,W-tip.offsetWidth))+'px';
    $('#markers').innerHTML = lines ? `<path d="M${x(index)} 10V${floor}" stroke="#94a5bf" stroke-dasharray="4 3"/>` +
      keys.map((k,j) => `<circle cx="${x(index)}" cy="${y(index,j)}" r="5" fill="${j?'#09b49a':'#3268f5'}" stroke="white" stroke-width="2"/>`).join('') : '';
  }
  plot.onpointermove = plot.onpointerdown = e => {
    const fraction = (e.clientX-plot.getBoundingClientRect().left-left)/width;
    show(lines ? Math.round(fraction*(size-1)) : Math.floor(fraction*size));
  };
  plot.onfocus = () => show(index);
  plot.onpointerleave = plot.onblur = () => { tip.hidden=true; $('#markers').innerHTML=''; };
  plot.onkeydown = e => {
    if (e.key === 'ArrowRight') show(index+1);
    if (e.key === 'ArrowLeft') show(index-1);
    if (e.key === 'Escape') plot.blur();
  };
}

// Each legend entry filters the entire dashboard.
function renderAllocation() {
  let offset = 0;
  const slices = [], shares = [];
  campaigns.forEach((c,i) => {
    const share = total.spend ? 100*c.spend/total.spend : 0;
    const gap = share===100 ? 0 : Math.min(share/5,.55);
    if (share) slices.push(`<circle cx="50" cy="50" r="42" pathLength="100" fill="none"
      stroke="${c.color}" stroke-width="14" stroke-dasharray="${share-gap} 100" stroke-dashoffset="-${offset}">
      <title>${escapeHTML(c.name)} · ${fmt('spend',c.spend)}</title></circle>`);
    offset += share;
    shares.push(`<button class="share" data-index="${i}" title="${escapeHTML(c.name)} · ${fmt('spend',c.spend)}">
      <i class="dot" style="--color:${c.color}"></i><span>${escapeHTML(c.name)}</span>
      <b>${total.spend ? num(share,1)+'%' : '—'}</b></button>`);
  });
  const amount = total.spend >= 100000 ? '$'+compact.format(total.spend) : fmt('spend',total.spend);
  $('#allocation').innerHTML = `<div class="ring">
    <svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42" fill="none" stroke="#f0f3f9" stroke-width="14"/>${slices.join('')}</svg>
    <div class="center">Total spend<strong>${amount}</strong></div></div>
    <div class="shares">${shares.join('')}</div>`;
}
function renderBars() {
  const byPlatform = location.hash==='#platforms';
  $('#compare h2').textContent = byPlatform ? 'Performance by platform' : 'Campaign comparison';
  const records = byPlatform ? platforms : campaigns;
  const key = $('#measure').value;
  const max = Math.max(...records.map(c => c[key])) || 1;
  $('#bars').innerHTML = [...records].sort((a,b) => b[key]-a[key]).map(c =>
    `<div class="bar"><span class="cut" title="${escapeHTML(c.name)}">${escapeHTML(c.name)}</span>
    <i style="background:${c.color};width:${100*c[key]/max}%"></i><b>${fmt(key,c[key])}</b></div>`).join('');
}

const columns = {name:'Campaign',...labels,revenue:'Revenue',roi:'ROI'};
let keys;
function tableRows() {
  const query = $('#search').value.trim().toLowerCase();
  return campaigns.filter(c => c.name.toLowerCase().includes(query)).sort((a,b) => {
    if (sortKey === 'name') return direction*a.name.localeCompare(b.name);
    if (a[sortKey] == null || b[sortKey] == null) return (a[sortKey]==null)-(b[sortKey]==null);
    return direction*(a[sortKey]-b[sortKey]);
  });
}
function renderTable() {
  const rows = tableRows();
  $('#count').textContent = rows.length;
  $('#export').disabled = !rows.length;
  $('#columns').innerHTML = keys.map(k => {
    const active = k === sortKey;
    const order = direction === 1 ? 'ascending' : 'descending';
    return `<th scope="col" ${active?'aria-sort="'+order+'"':''}><button data-key="${k}">${columns[k]}
      ${active?(direction===1?'↑':'↓'):icon('sort')}</button></th>`;
  }).join('');
  function cells(c) {
    return keys.slice(1).map(k => '<td>'+fmt(k,c[k])+'</td>').join('');
  }
  $('#campaignBody').innerHTML = rows.map(c => {
    let badge = '';
    if (ranking.best.includes(c)) badge = '<span class="badge best">Best</span>';
    if (ranking.worst.includes(c)) badge = '<span class="badge worst">'+(c.conversions?'Worst':'No conversions')+'</span>';
    return `<tr><td><i class="dot" style="--color:${c.color}"></i>${escapeHTML(c.name)}${badge}</td>${cells(c)}</tr>`;
  }).join('') || '<tr><td colspan="'+keys.length+'">No matching campaigns. Try another name.</td></tr>';
  $('tfoot').innerHTML = rows.length===campaigns.length ? '<tr><td>Total</td>'+cells(total)+'</tr>' : '';
}

function renderIdeas() {
  const {best,worst,reason} = ranking;
  const cards = [];
  function card(type,title,heading,body) {
    const color = {rise:'#07976e',fall:'#cd6217',bulb:'#3268f5'}[type];
    cards.push(`<article class="panel"><div class="status" style="--accent:${color};--tint:${color}14">
      <i>${icon(type)}</i>${title}</div><h3>${escapeHTML(heading)}</h3><p>${escapeHTML(body)}</p></article>`);
  }
  if (reason) card('bulb','Comparison',reason,'Compare at least two active campaigns with different results to identify a leader.');
  if (best.length) {
    const c = best[0];
    const next = best.some(d=>d.conversions<10) ? 'Collect more conversions before changing the budget.' :
      'Test a small budget increase and check that the cost stays near this level.';
    card('rise','Best performance',best.map(d=>d.name).join(', '),fmt('cpa',c.cpa)+' per conversion. '+next);
  }
  if (worst.length) {
    const c = worst[0];
    let next = 'Check the landing page and test a shorter conversion form.';
    if (c.ctr !== null && c.ctr < total.ctr) next = 'CTR is below the overall rate. Test a new headline with a more specific audience.';
    if (c.cpa === null) next = 'Verify conversion tracking and the checkout or signup flow before spending more.';
    card('fall',c.cpa===null?'No conversions':'Worst performance',worst.map(d=>d.name).join(', '),
      (c.cpa===null?'Spend produced no conversions.':fmt('cpa',c.cpa)+' per conversion.')+' '+next);
  }
  const summary = 'CTR '+fmt('ctr',total.ctr)+' · CPC '+fmt('cpc',total.cpc)+' · Cost per conversion '+fmt('cpa',total.cpa)+'.';
  card('bulb','Overall efficiency',summary,total.conversions ? 'Compare the cost per conversion with the value of a typical conversion before changing bids.' :
    'Review tracking and targeting. A dash means there is no denominator for that metric.');
  $('#recommendations').innerHTML = cards.join('');
}

// File import and export both happen entirely in the browser.
function download(name, text) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text],{type:'text/csv;charset=utf-8'}));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href),1000);
}
$('#sample').onclick = $('#template').onclick = () => download('sample.csv',sampleCSV);
$('#export').onclick = () => {
  const lines = ['Campaign,Spend,Impressions,Clicks,Conversions,CTR (%),CPC,Cost per conversion'+(keys.includes('roi')?',Revenue,ROI (%)':'')];
  for (const c of tableRows()) {
    // Quote names, and keep spreadsheet apps from evaluating them as formulas.
    const name = (/^[=+@-]/.test(c.name) ? "'" : '') + c.name.replaceAll('"','""');
    const values = keys.slice(1).map(k => c[k]==null ? '' : c[k].toFixed(['impressions','clicks','conversions'].includes(k)?0:2));
    lines.push(['"'+name+'"',...values].join(','));
  }
  download('campaign-report.csv',lines.join('\r\n'));
};
async function importFile(file) {
  if (!file) return;
  try {
    if (!/\.csv$/i.test(file.name)) throw Error('Choose a .csv file.');
    if (file.size > 5*1024*1024) throw Error('Choose a CSV smaller than 5 MB.');
    loadData(await file.text(),file.name);
    $('#importBox').close();
  } catch (e) {
    $('#error').textContent = e.message;
  }
}
$('#upload').onclick = () => {
  $('#error').textContent = '';
  $('#importBox').showModal();
};
$('#drop').onclick = () => $('#file').click();
$('#file').onchange = e => { importFile(e.target.files[0]); e.target.value=''; };
$('#drop').ondragover = e => { e.preventDefault(); $('#drop').classList.add('drag'); };
$('#drop').ondragleave = () => $('#drop').classList.remove('drag');
$('#drop').ondrop = e => {
  e.preventDefault();
  $('#drop').classList.remove('drag');
  importFile(e.dataTransfer.files[0]);
};
$('#reset').onclick = () => loadData(sampleCSV);
$('#about').onclick = () => $('#aboutBox').showModal();
document.querySelectorAll('.close').forEach(b => b.onclick = () => b.closest('dialog').close());
$('#dates').onclick = () => {
  for (const input of [$('#start'),$('#end')]) {
    input.min = dates[0];
    input.max = dates.at(-1);
  }
  $('#start').value = dateFrom;
  $('#end').value = dateTo;
  $('#dateError').textContent = '';
  $('#dateBox').showModal();
};
$('#allDates').onclick = () => {
  $('#start').value = dates[0];
  $('#end').value = dates.at(-1);
};
$('#range').onsubmit = e => {
  e.preventDefault();
  const from = $('#start').value, to = $('#end').value;
  if (!data.some(r=>r.date>=from && r.date<=to && (!filter.value || r.name===filter.value))) {
    $('#dateError').textContent = from>to ? 'The start date must come first.' : 'No records for this range and campaign.';
    return;
  }
  dateFrom = from; dateTo = to;
  $('#dateBox').close();
  refresh();
};
$('#allocation').onclick = e => {
  const btn = e.target.closest('.share');
  if (!btn) return;
  filter.value = campaigns[btn.dataset.index].name;
  refresh();
};
$('#columns').onclick = e => {
  const btn = e.target.closest('button');
  if (!btn) return;
  const key = btn.dataset.key;
  direction = key===sortKey ? -direction : (key==='name'?1:-1);
  sortKey = key;
  renderTable();
  $('#columns [aria-sort] button').focus({preventScroll:true});
};
$('#search').oninput = renderTable;
$('#measure').onchange = renderBars;
$('#interval').onchange = renderPlot;
for (const selector of ['#left','#right']) {
  $(selector).onchange = () => {
    const other = $(selector==='#left'?'#right':'#left');
    if (other.value === $(selector).value) other.value = metrics.find(k => k!==other.value);
    renderPlot();
  };
}
filter.onchange = refresh;
$('#more').onclick = () => {
  for (const s of document.querySelectorAll('#extraFields select')) s.value=selected[s.id] || '';
  $('#extraBox').showModal();
};
$('#applyExtra').onclick = () => {
  selected = {};
  for (const s of document.querySelectorAll('#extraFields select')) if (s.value) selected[s.id]=s.value;
  $('#extraBox').close();
  refresh();
};
$('#clearExtra').onclick = () => { selected={}; $('#extraBox').close(); refresh(); };
$('#clear').onclick = () => {
  selected={}; filter.value=''; dateFrom=dates[0]; dateTo=dates.at(-1); refresh();
};
$('#chips').onclick = e => {
  const button = e.target.closest('button');
  if (button) { delete selected[button.dataset.field]; refresh(); }
};
window.onhashchange = () => { refresh(); window.scrollTo(0,0); };
new ResizeObserver(renderPlot).observe(plot);
loadData(sampleCSV);
