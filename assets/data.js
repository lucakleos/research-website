/* =================================================================
   RESEARCH DATA
   Everything below is ILLUSTRATIVE SAMPLE DATA, generated so the
   site looks and works as it will with ~200 clients. Companies are
   fictional. Replace with real entries: one object per company,
   report, video or article, using the same fields.
   ================================================================= */
const TODAY = "2026-12-05";

const MARKETS = [
  ["UK – AIM","Europe"],["UK – Main Market","Europe"],["US – Nasdaq","North America"],["US – NYSE American","North America"],
  ["US – OTCQX","North America"],["Canada – TSX Venture","North America"],["Canada – TSX","North America"],["Australia – ASX","Asia Pacific"],
  ["Sweden – First North","Europe"],["Norway – Euronext Growth","Europe"],["France – Euronext Growth","Europe"],["Germany – Scale","Europe"],
  ["Italy – Euronext Growth Milan","Europe"],["Spain – BME Growth","Europe"],["Netherlands – Euronext","Europe"],["Switzerland – SIX","Europe"],
  ["Poland – NewConnect","Europe"],["Japan – TSE Growth","Asia Pacific"],["Singapore – Catalist","Asia Pacific"],["Hong Kong – GEM","Asia Pacific"],
  ["India – NSE Emerge","Asia Pacific"],["Israel – TASE","Middle East & Africa"],["Brazil – B3","Latin America"],["Mexico – BIVA","Latin America"],
  ["South Africa – JSE AltX","Middle East & Africa"],["Ireland – Euronext Dublin","Europe"]
];
const REGIONS = ["Europe","North America","Asia Pacific","Latin America","Middle East & Africa"];
const SECTORS = {
  "Technology":["Systems","Software","Networks","Digital","Data"],
  "Healthcare":["Therapeutics","Diagnostics","Medical","Health","Biosciences"],
  "Industrials":["Engineering","Industries","Automation","Logistics","Aerospace"],
  "Energy":["Energy","Power","Renewables","Grid"],
  "Materials":["Minerals","Resources","Metals","Materials"],
  "Consumer":["Brands","Foods","Retail","Leisure"],
  "Financials":["Capital","Payments","Insurance","Lending"],
  "Real Estate":["Properties","Estates","Living"],
  "Communications":["Media","Telecom","Broadcast"]
};
const SYL_A = ["Al","Bren","Cor","Dal","Ever","Fal","Gar","Hal","Ister","Kel","Lor","Mar","Nor","Ost","Pen","Quill","Ros","Sel","Tor","Val","Wes","Zan","Ard","Bel"];
const SYL_B = ["dex","vane","mont","tra","lith","ora","wick","ton","via","stone"];
const DESC = {
  "Technology":"builds software that {x}. Revenue is mostly recurring subscriptions from mid-sized customers.",
  "Healthcare":"develops products that {x}. It sells through hospitals and distributors in several countries.",
  "Industrials":"designs and makes equipment that {x}. Most revenue comes from long-term contracts.",
  "Energy":"owns and operates assets that {x}. Cash flows are largely contracted.",
  "Materials":"explores and develops projects that {x}. It is moving from study stage toward production.",
  "Consumer":"sells branded products that {x}. Growth comes from new retail listings and online sales.",
  "Financials":"provides services that {x}. It earns fees and interest from a loyal customer base.",
  "Real Estate":"owns properties that {x}. Rental income is long-dated and inflation-linked.",
  "Communications":"runs networks and media that {x}. Revenue mixes subscriptions and advertising."
};
const WHAT = {
  "Technology":["help small banks run their core systems","plan delivery routes for truck fleets","secure hospital networks","automate tax filings for SMEs","manage energy use in large buildings"],
  "Healthcare":["detect infections faster","treat rare skin conditions","support home dialysis","monitor heart rhythm remotely","speed up cancer diagnosis"],
  "Industrials":["automate warehouses","inspect railway tracks","cut fuel use in shipping","build components for aircraft","filter industrial water"],
  "Energy":["store power for the grid","generate solar power in southern Europe","produce biogas from farm waste","connect offshore wind","supply hydrogen to industry"],
  "Materials":["supply copper for electrification","produce battery-grade lithium","recycle rare earth magnets","mine high-grade gold","make specialty glass"],
  "Consumer":["serve premium pet food","sell plant-based snacks","run boutique fitness studios","sell outdoor clothing","bottle craft soft drinks"],
  "Financials":["process card payments for small merchants","insure specialty vehicles","lend to small businesses","manage pensions for SMEs","offer cross-border payroll"],
  "Real Estate":["house students in undersupplied cities","serve last-mile logistics tenants","provide senior living","host data-centre tenants","offer flexible offices"],
  "Communications":["deliver rural fibre broadband","publish trade magazines","run regional radio","stream niche sports","sell outdoor advertising"]
};
const HOOK = ["A quiet compounder","Built to scale","Leader in a niche","An overlooked growth story","Cash-generative and underfollowed","Turning the corner","A platform for consolidation","Contracted growth, visible cash flow","From pilot to production","The next phase of growth","Profitable growth at a modest valuation","A clear path to profitability"];
const RES = ["Margins ahead of expectations","Revenue growth accelerates","In line, outlook reiterated","Order book at a record","Cash generation strengthens","Softer quarter, guidance kept","Strong start to the year","Recurring revenue keeps climbing","Costs weigh, demand holds up","Balance sheet de-risked"];
const FLASH = ["Major contract win","Acquisition extends reach","Placing to fund expansion","CEO succession announced","Guidance raised","Guidance trimmed","Product approval received","First dividend declared","New distribution partner","Capital markets day takeaways"];

const R = rng(20261207);
const pick = a => a[Math.floor(R() * a.length)];
const iso = d => d.toISOString().slice(0, 10);
const addDays = (s, n) => { const d = new Date(s + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return iso(d); };
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const COMPANIES = [], REPORTS = [], VIDEOS = [], ARTICLES = [];
const sectorNames = Object.keys(SECTORS);
const STEMS = SYL_A.flatMap(a => SYL_B.map(b => a + b)).sort(() => R() - .5);
for (let i = 0; i < 204; i++) {
  const sector = sectorNames[i % sectorNames.length];
  const name = STEMS[i] + " " + pick(SECTORS[sector]);
  const priv = R() < .24;
  const mk = pick(MARKETS);
  const region = priv ? pick(REGIONS) : mk[1];
  const size = priv ? Math.round(8 + R() * R() * 260) : Math.round(Math.exp(Math.log(12) + R() * R() * (Math.log(2400) - Math.log(12))));
  const start = addDays("2023-02-01", Math.floor(R() * 1340));
  COMPANIES.push({
    id: slug(name), name, sector, region,
    type: priv ? "Private" : "Listed",
    market: priv ? "Private" : mk[0],
    status: priv ? pick(["Raising capital", "Sale process", "Preparing to list"]) : "Listed",
    size, // market cap (listed) or revenue (private), USD m
    since: start,
    desc: name + " " + DESC[sector].replace("{x}", pick(WHAT[sector]))
  });
}

const period = d => { const m = +d.slice(5, 7), y = +d.slice(0, 4);
  return m <= 1 ? "Trading update" : m <= 4 ? "FY" + String(y - 1).slice(2) : m <= 6 ? "Q1" : m <= 9 ? "H1" : m <= 11 ? "Q3" : "Trading update"; };

COMPANIES.forEach((c, ci) => {
  const first = c.type === "Private" ? pick(["Fundraising report", "Sell-side profile", "Pre-IPO report"]) : "Initiation";
  const add = (type, date, title) => REPORTS.push({
    id: c.id + "-" + date, company: c.id, name: c.name, sector: c.sector, region: c.region, market: c.market, ctype: c.type,
    type, date, title, pages: type === "Initiation" || type.includes("report") || type.includes("profile") ? 24 + Math.floor(R() * 22) : 6 + Math.floor(R() * 8)
  });
  add(first, c.since, first === "Initiation" ? "Initiation: " + pick(HOOK).toLowerCase().replace(/^./, s => s.toUpperCase()) : pick(HOOK));
  let d = c.since;
  while (true) {
    d = addDays(d, 70 + Math.floor(R() * 60));
    if (d > TODAY) break;
    if (R() < .22) add("Flash note", d, pick(FLASH));
    else add(c.type === "Private" ? "Update" : "Results update", d, (c.type === "Private" ? "Update: " : period(d) + ": ") + pick(RES));
  }
  if (ci % 2 === 0 || ci % 5 === 0) {
    const vd = addDays(c.since, 10 + Math.floor(R() * 30));
    if (vd <= TODAY) VIDEOS.push({ id: "v" + ci, company: c.id, name: c.name, sector: c.sector, region: c.region, kind: "Interview", title: "In conversation with the CEO of " + c.name, date: vd, dur: (6 + Math.floor(R() * 14)) + ":" + String(Math.floor(R() * 60)).padStart(2, "0") });
  }
  if (ci % 3 === 0) {
    const vd = addDays(TODAY, -Math.floor(R() * 420));
    if (vd >= c.since) VIDEOS.push({ id: "s" + ci, company: c.id, name: c.name, sector: c.sector, region: c.region, kind: "Explainer", title: c.name + " in three minutes", date: vd, dur: "3:" + String(Math.floor(R() * 40) + 10) });
  }
});
REPORTS.sort((a, b) => b.date.localeCompare(a.date));
VIDEOS.sort((a, b) => b.date.localeCompare(a.date));

const ATOP = [
  ["The {s} companies nobody is talking about", "Five {s} names under our coverage where the numbers have moved faster than the share price."],
  ["What {r} small caps tell us about the cycle", "Order books, margins and hiring across our {r} coverage this quarter."],
  ["Reading the results season: {s}", "The patterns we saw across every {s} company we cover."],
  ["Why private {s} companies are raising now", "What founders told us, and what investors are asking for."],
  ["{r}: where the overlooked value sits", "A map of under-followed companies by size and sector."],
  ["How to read a small-cap balance sheet", "The five lines we check first, with examples from our coverage."]
];
for (let i = 0; i < 84; i++) {
  const s = pick(sectorNames), r = pick(REGIONS), t = pick(ATOP);
  ARTICLES.push({ id: "a" + i, sector: s, region: r, title: t[0].replace("{s}", s.toLowerCase()).replace("{r}", r), dek: t[1].replace("{s}", s.toLowerCase()).replace("{r}", r), date: addDays(TODAY, -i * 9 - Math.floor(R() * 6)), mins: 4 + Math.floor(R() * 9) });
}

/* illustrative financials for a company, stable for each company */
function financials(c) {
  const r = rng([...c.id].reduce((a, ch) => a * 31 + ch.charCodeAt(0) >>> 0, 7));
  const rev0 = c.type === "Listed" ? Math.max(4, c.size * (.25 + r() * .9)) : c.size;
  const g = .06 + r() * .22, m = .06 + r() * .22;
  const years = ["FY23", "FY24", "FY25", "FY26e", "FY27e"];
  let rev = rev0 / Math.pow(1 + g, 3);
  return years.map((y, i) => {
    rev = i ? rev * (1 + g + (r() - .5) * .08) : rev;
    const mm = Math.min(.4, m + i * .012 + (r() - .5) * .02);
    return { y, rev, ebitda: rev * mm, margin: mm, net: rev * (mm - .07), est: y.endsWith("e") };
  });
}
function barChart(svg, fin) {
  const draw = () => {
    const W = svg.clientWidth, H = svg.clientHeight, pad = 34, max = Math.max(...fin.map(f => f.rev)) * 1.15;
    const bw = (W - pad * 2) / fin.length * .56, step = (W - pad * 2) / fin.length;
    svg.innerHTML = [0, .25, .5, .75, 1].map(t => `<line x1="${pad}" x2="${W - 8}" y1="${(H - 28) - (H - 48) * t}" y2="${(H - 28) - (H - 48) * t}" stroke="#dfe3ea"/>`).join("") +
      fin.map((f, i) => { const h = (H - 48) * f.rev / max, x = pad + step * i + (step - bw) / 2;
        return `<rect x="${x}" y="${H - 28 - h}" width="${bw}" height="${h}" fill="${f.est ? "#5b7aa6" : "#163463"}"/>` +
          `<text x="${x + bw / 2}" y="${H - 28 - h - 7}" text-anchor="middle" font-size="12" fill="#0c1524" font-family="Inter">${f.rev.toFixed(0)}</text>` +
          `<text x="${x + bw / 2}" y="${H - 8}" text-anchor="middle" font-size="12" fill="#6b7488" font-family="Inter">${f.y}</text>`; }).join("");
  };
  new ResizeObserver(draw).observe(svg); draw();
}
