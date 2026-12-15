// The data layer is independent of the page, so it can be tested in Node.
const metrics = ['spend', 'impressions', 'clicks', 'conversions'];
const labels = {spend:'Spend', impressions:'Impressions', clicks:'Clicks',
  conversions:'Conversions', ctr:'CTR', cpc:'CPC', cpa:'Cost / conv.'};

// Read standard comma-separated files, including quoted commas and doubled quotes.
function csvRows(text) {
  const rows = [];
  let row = [], field = '', quoted = false, closed = false;
  text = text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c !== '"') field += c;
      else if (text[i+1] === '"') { field += '"'; i++; }
      else { quoted = false; closed = true; }
    } else if (c === ',' || c === '\n') {
      row.push(field.trim());
      field = ''; closed = false;
      if (c === '\n') {
        if (row.length > 1 || row[0]) rows.push(row);
        row = [];
      }
    } else if (c === '"' && !field.trim() && !closed) {
      quoted = true; field = '';
    } else if (c === '"' || (closed && c.trim())) {
      throw Error('Check the quotation marks in record ' + (rows.length + 1) + '.');
    } else field += c;
  }
  if (quoted) throw Error('A quoted field is missing its closing quotation mark.');
  if (row.length || field.trim()) rows.push([...row, field.trim()]);
  return rows;
}

function readCSV(text) {
  const [headers, ...data] = csvRows(text);
  if (!headers || !data.length) throw Error('Include a header and at least one campaign row.');
  const aliases = {campaignname:'campaign', adspend:'spend', totalspend:'spend',
    amountspent:'spend', spendusd:'spend', cost:'spend', day:'date',
    channel:'platform',targetaudience:'audience',campaigngoal:'goal',objective:'goal'};
  const fields = headers.map(header => {
    const key = header.toLowerCase().replace(/[\s_()\-]/g, '');
    return Object.hasOwn(aliases, key) ? aliases[key] : key;
  });
  const required = ['campaign', ...metrics];
  for (const key of [...required,'date','revenue','platform','audience','goal']) {
    if (required.includes(key) && !fields.includes(key)) throw Error('Missing column: ' + key + '.');
    if (fields.indexOf(key) !== fields.lastIndexOf(key)) throw Error('Duplicate column: ' + key + '.');
  }
  const totals = {spend:0, impressions:0, clicks:0, conversions:0, revenue:0};
  const numeric = fields.includes('revenue') ? [...metrics,'revenue'] : metrics;
  return data.map((values, index) => {
    const get = key => values[fields.indexOf(key)];
    const fail = message => { throw Error('Record ' + (index + 2) + ': ' + message); };
    if (values.length !== fields.length) fail('Expected ' + fields.length + ' columns. Check the commas.');
    const name = get('campaign'), date = get('date');
    if (!name) fail('Enter a campaign name.');
    if (date !== undefined && (!/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      !Number.isFinite(Date.parse(date)) || new Date(date).toISOString().slice(0,10) !== date)) {
      fail('Use a real date in YYYY-MM-DD format.');
    }
    const row = {name, date};
    for (const key of ['platform','audience','goal']) {
      if (fields.includes(key)) row[key] = get(key) || 'Unspecified';
    }
    for (const key of numeric) {
      const money = key === 'spend' || key === 'revenue';
      const raw = money ? get(key).replace(/^\$\s*/, '') : get(key);
      const pattern = money ? /^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?$/ : /^(?:\d+|\d{1,3}(?:,\d{3})+)$/;
      if (!pattern.test(raw)) fail('Enter a non-negative ' + (money ? 'USD amount (up to 2 decimals)' : 'whole number') + ' for ' + key + '.');
      const number = Number(raw.replaceAll(',', ''));
      row[key] = money ? Math.round(number * 100) : number; // Add money in cents.
      totals[key] += row[key];
      if (!Number.isSafeInteger(totals[key])) fail('The total for ' + key + ' is too large.');
    }
    return row;
  });
}

function summarize(rows) {
  const result = {spend:0, impressions:0, clicks:0, conversions:0};
  for (const row of rows) for (const key of metrics) result[key] += row[key];
  result.spend /= 100;
  if (rows[0]?.revenue !== undefined) {
    result.revenue = rows.reduce((sum,r)=>sum+r.revenue,0)/100;
    result.roi = result.spend ? 100*(result.revenue-result.spend)/result.spend : null;
  }
  result.ctr = result.impressions ? 100 * result.clicks / result.impressions : null;
  result.cpc = result.clicks ? result.spend / result.clicks : null;
  result.cpa = result.conversions ? result.spend / result.conversions : null;
  return result;
}

function groupBy(rows, key) {
  const groups = new Map();
  for (const row of rows) {
    const value = row[key];
    if (!groups.has(value)) groups.set(value, []);
    groups.get(value).push(row);
  }
  return Array.from(groups, ([name, records]) => ({name, ...summarize(records)}));
}

function rank(campaigns) {
  // Spending without conversions ranks last. Skip campaigns with neither.
  const eligible = campaigns.filter(c => c.spend || c.conversions);
  const score = c => c.cpa ?? Infinity;
  eligible.sort((a,b) => score(a) - score(b));
  const first = eligible[0], last = eligible.at(-1);
  if (!first) return {best:[], worst:[], reason:'No campaign has spend or conversions yet.'};
  if (first.cpa === null) return {best:[], worst:eligible, reason:'No campaign converted.'};
  if (eligible.length === 1) return {best:[], worst:[], reason:'Only one campaign has spend or conversions.'};
  if (score(first) === score(last)) return {best:[], worst:[], reason:'All active campaigns have the same cost per conversion.'};
  return {best:eligible.filter(c => score(c) === score(first)),
    worst:eligible.filter(c => score(c) === score(last))};
}

if (typeof module !== 'undefined') module.exports = {readCSV, summarize, groupBy, rank};
