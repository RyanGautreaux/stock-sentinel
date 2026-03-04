// SENTINEL GLOBAL WATCHLIST — 1000 Stocks
// All tradeable on Robinhood and/or Fidelity (US exchanges + ADRs)
// Organized by: Top 30 GDP countries
// Note: International stocks listed as ADRs on NYSE/NASDAQ

const GLOBAL_WATCHLIST = {
  // === UNITED STATES (S&P 500 core + growth) ===
  US: [
    // Mega Cap
    "AAPL","MSFT","GOOGL","AMZN","NVDA","META","TSLA","BRK.B","AVGO","LLY",
    "JPM","V","XOM","UNH","MA","COST","PG","JNJ","HD","ABBV",
    "WMT","NFLX","CRM","BAC","AMD","ORCL","CVX","MRK","KO","PEP",
    "TMO","ACN","LIN","MCD","CSCO","ABT","ADBE","DHR","WFC","PM",
    "GE","TXN","ISRG","QCOM","INTU","BKNG","CMCSA","AMGN","PFE","RTX",
    // Large Cap
    "AMAT","NOW","BLK","UNP","SPGI","T","NEE","AXP","HON","UBER",
    "MS","BMY","LOW","ETN","VRTX","DE","SYK","SCHW","C","LRCX",
    "BSX","ADP","PGR","MDLZ","CB","REGN","ADI","GILD","PANW","KLAC",
    "MU","SHW","ITW","FI","BDX","SNPS","CDNS","SO","CI","CME",
    "CL","GS","DUK","TGT","ICE","EQIX","MCO","PH","MSI","PYPL",
    // Mid-Large Cap
    "ZTS","MMC","APD","CTAS","HUM","WELL","CMG","EMR","ORLY","MCK",
    "AON","AJG","CARR","WM","GD","TT","COF","SLB","ROP","ECL",
    "AZO","APH","AFL","PSA","D","PCAR","BK","AIG","TFC","MPC",
    "SPG","NEM","AMP","ALL","HLT","KMB","F","GM","YUM","MCHP",
    "DHI","GIS","TEL","LEN","FAST","IDXX","EA","KR","CTVA","ROST",
    // Growth & Tech
    "PLTR","COIN","SQ","SNAP","SHOP","MELI","DDOG","NET","ZS","MDB",
    "CRWD","SNOW","BILL","TEAM","HUBS","ABNB","DASH","RBLX","U","PATH",
    "RIVN","LCID","SOFI","HOOD","AFRM","UPST","IONQ","SMCI","ARM","CELH",
    "TOST","TTD","OKTA","ZI","CFLT","S","APP","PINS","ROKU","SPOT",
    "LI","XPEV","NIO","GRAB","SE","CPNG","DUOL","MNDY","GTLB","AI",
    // Value & Dividend
    "VZ","IBM","INTC","DIS","BA","MMM","CAT","DOW","WBA","CVS",
    "MO","BTI","PM","KHC","SWK","FIS","PARA","LUMN","NWL","OXY",
    "DVN","HAL","FANG","COP","EOG","MRO","PSX","VLO","HES","PXD",
    // REITs & Financials
    "AMT","PLD","CCI","O","VICI","WPC","MPW","ARE","IRM","DLR",
    "BX","KKR","APO","ARES","OWL","TROW","SCHW","NDAQ","CME","ICE",
    // Biotech & Pharma
    "MRNA","BIIB","REGN","VRTX","SGEN","BMRN","ALNY","EXAS","HALO","PCVX",
    "RARE","SRPT","INCY","NBIX","UTHR","IONS","EXEL","JAZZ","BHVN","CRVS",
    // Healthcare
    "HCA","ELV","CNC","MOH","DXCM","ALGN","HOLX","PODD","INSP","IRTC",
    // Industrial & Defense
    "LMT","NOC","GD","RTX","HII","TXT","LHX","AXON","TDG","HWM",
    // Consumer
    "NKE","SBUX","LULU","TJX","RH","WSM","DECK","BIRK","ONON","CROX",
    // Semiconductors
    "TSM","ASML","KLAC","LRCX","AMAT","ON","MRVL","NXPI","GFS","WOLF",
    // Utilities & Energy Transition
    "NEE","AES","ENPH","FSLR","SEDG","RUN","NOVA","ARRY","STEM","BE",
    // Small-Mid Growth
    "AXON","WDAY","VEEV","PAYC","PCTY","GWRE","FRSH","BRZE","CWAN","ESTC"
  ],
  // === CHINA (ADRs) ===
  CN: [
    "BABA","JD","PDD","BIDU","TME","NTES","BILI","IQ","ZTO","VIPS",
    "TCOM","MNSO","YMM","KC","DIDI","XPEV","NIO","LI","TAL","EDU",
    "FUTU","TIGR","QFIN","LX","FINV","GDS","VNET","WB","YY","HUYA",
    "BEKE","ZH","GOTU","LEGN","ZLAB","BGI","BGNE","HTHT","ATHM","YUMC"
  ],
  // === JAPAN (ADRs) ===
  JP: [
    "TM","SONY","HMC","MUFG","NMR","SMFG","MFG","IX","KUBTY","NTT",
    "NTDOY","DSGX","APTV","CAJ","SNE","FANUY","KYOCY","BRDCY","OFLLY","TOYOF"
  ],
  // === GERMANY (ADRs) ===
  DE: [
    "SAP","DB","SSNLF","ADDYY","SIEGY","BAMXY","DTEGY","BAYRY","BASFY","VWAGY",
    "POAHY","DAIMAY","HENKY","FSNUY","MUVMY","CMPGY","IFNNY","PMMAF","ZLNDY","RHHBY"
  ],
  // === UNITED KINGDOM (ADRs) ===
  GB: [
    "SHEL","BP","AZN","GSK","HSBC","RIO","BHP","UL","DEO","BTI",
    "LYG","BCS","NWG","WPP","VOD","RELX","JRI","LNSTY","PRMRF","ARMHY"
  ],
  // === INDIA (ADRs) ===
  IN: [
    "INFY","WIT","IBN","HDB","TTM","RDY","SIFY","WNS","MMYT","YTRA"
  ],
  // === FRANCE (ADRs) ===
  FR: [
    "TTE","SNY","DANOY","LVMUY","PPRUY","LRLCY","PUBGY","BNPQY","CMPGY","STLA",
    "AIQUY","DSFIR","ORLEY","MGDDY","SDXAY"
  ],
  // === BRAZIL (ADRs) ===
  BR: [
    "VALE","PBR","ITUB","BBD","ABEV","SBS","UGP","BRFS","ERJ","CIG",
    "ELP","BSBR","AFYA","VTMR","NU"
  ],
  // === CANADA ===
  CA: [
    "RY","TD","BNS","BMO","CM","CP","CNI","ENB","TRP","SU",
    "CNQ","MFC","SLF","GWO","BCE","TU","SHOP","LSPD","BB","NTR",
    "GOLD","WPM","FNV","AEM","K","TECK","CCJ","MG","DOL","QSR"
  ],
  // === SOUTH KOREA (ADRs) ===
  KR: [
    "SSNLF","LPL","PKX","KB","SHG","WF","COUPF","NCSOFT","HYBE","LG"
  ],
  // === AUSTRALIA (ADRs) ===
  AU: [
    "BHP","RIO","WDS","JHX","ATLKY","CSL","ANZBY","NABZY","CBAUF","MQBKY"
  ],
  // === NETHERLANDS ===
  NL: [
    "ASML","NXP","ING","STLA","AER","QGEN","ASM","HEIA","PHG","RACE"
  ],
  // === SWITZERLAND (ADRs) ===
  CH: [
    "NVS","NSRGY","ROG","UBSG","CS","ABB","LONN","GIVN","SCMN","ZURVY"
  ],
  // === TAIWAN (ADRs) ===
  TW: [
    "TSM","UMC","ASX","HIMX","CHPT","IMOS","SILC","AEHR"
  ],
  // === MEXICO (ADRs) ===
  MX: [
    "AMX","CX","FMX","KOF","TV","BSMX","OMAB","PAC","ASR","VLRS"
  ],
  // === SPAIN (ADRs) ===
  ES: [
    "TEF","SAN","BBVA","IBE","REPYY","IDEXY","GRFS","CABFY"
  ],
  // === ITALY (ADRs) ===
  IT: [
    "RACE","STLA","ENI","ENEL","ENIA","LUX","PRYMY"
  ],
  // === INDONESIA (ADRs) ===
  ID: [
    "TLKM","BBRI","BMRI","BBNI","ASII","HMSP","UNVR"
  ],
  // === SAUDI ARABIA ===
  SA: [
    "ARMCO"  // Saudi Aramco via intl brokers
  ],
  // === TURKEY (ADRs) ===
  TR: [
    "TKC","APTS"
  ],
  // === SWEDEN (ADRs) ===
  SE: [
    "SPOT","ERIC","VOLVY","ATCO","ESSITY","SAAB"
  ],
  // === ARGENTINA (ADRs) ===
  AR: [
    "YPF","GGAL","BMA","CEPU","PAM","LOMA","TEO","MELI","GLOB","BIOX"
  ],
  // === ISRAEL ===
  IL: [
    "CHKP","MNDY","NICE","WIX","CYBR","TEVA","GLBE","RSKD","FVRR","INMD"
  ],
  // === IRELAND ===
  IE: [
    "ACN","APTV","AON","JNJ","MDT","SMCI","PCRFY","RYANF","CRH","TRN"
  ],
  // === SINGAPORE (ADRs) ===
  SG: [
    "SE","GRAB","FLEX","SATS","KEP","SIA"
  ],
  // === THAILAND (ADRs) ===
  TH: [
    "BKKPF","PTTEP","CPALL"
  ],
  // === POLAND (ADRs) ===
  PL: [
    "CDPYF","ALLEGF"
  ],
  // === NORWAY (ADRs) ===
  NO: [
    "EQNR","MHGVY","NHYDY","ORKLY","KAHOT"
  ],
  // === BELGIUM ===
  BE: [
    "ANCTF","SOLVY","UCBJY"
  ],
  // === ADDITIONAL US (Russell 1000 fill) ===
  US_EXTRA: [
    "ACGL","ACHC","ACM","ADSK","AES","AGCO","AGL","AGNC","AIT","AKAM",
    "ALB","ALE","ALGM","ALLY","AMED","AMH","AMKR","AMN","AMPH","AN",
    "ANSS","APG","AR","ARC","ARNC","ASAN","ATSG","AVTR","AWI","AXS",
    "AYI","AZEK","AZPN","BAH","BALL","BAM","BAX","BFAM","BG","BIO",
    "BJ","BKR","BLDR","BLD","BMBL","BPMC","BRO","BURL","BWA","BWXT",
    "BXP","CACI","CADE","CAG","CAR","CART","CAT","CBOE","CBRE","CCCS",
    "CCK","CDAY","CEIX","CELZ","CFG","CFR","CHDN","CHD","CHE","CHH",
    "CHRD","CHRW","CHTR","CLF","CLH","CNH","CNM","CNP","COHR","COLM",
    "COR","CPB","CPRT","CRBG","CRS","CRUS","CSL","CUBE","CW","CZR",
    "DAL","DAR","DCI","DECK","DEI","DG","DINO","DLTR","DPZ","DRI",
    "DT","DTM","DUOL","DXC","DXPE","EAT","EBC","EFX","EHC","EIPI",
    "EL","EME","ENTG","EPAM","EQH","EQR","EQT","ESI","ESNT","ETSY",
    "EVR","EXAS","EXPE","EXR","FBIN","FCNCA","FDS","FICO","FIX","FLR",
    "FLS","FLT","FMC","FND","FOCS","FOX","FOXF","FR","FRT","FSLR",
    "FTI","FTNT","FTV","GBTG","GEN","GFL","GGG","GKOS","GL","GLW",
    "GNRC","GNTX","GOOGL","GPC","GPN","GRMN","GTES","GWRE","HAE","HAS",
    "HAYW","HBI","HCA","HEI","HES","HIG","HII","HLNE","HPE","HPQ",
    "HRB","HSIC","HST","HSY","HUBB","HUBS","HWM","HXL","IAC","IDA",
    "IEX","IIVI","ILMN","IOVA","IPG","IQV","IR","IRDM","IT","J",
    "JBHT","JKHY","JLL","JNPR","JOBY","KBR","KEX","KEY","KIM","KMI",
    "KNX","KVUE","L","LAMR","LANC","LAZ","LBRDK","LDOS","LEA","LFUS",
    "LGIH","LKQ","LNT","LPLA","LPX","LSI","LSTR","LUV","LVS","LW",
    "LYB","LYV","MAS","MAT","MANH","MAN","MASI","MBUU","MDU","MEDP",
    "MELI","MEOH","MKTX","MLI","MLM","MOG.A","MOH","MPWR","MRO","MRVL",
    "MSGS","MTCH","MTD","MTDR","MTN","MTZ","MUSA","NATI","NBIX","NCI",
    "NCLH","NDSN","NI","NNBR","NOVT","NRG","NSC","NTAP","NTRA","NUE",
    "NWSA","NYT","OC","ODFL","OGN","OHI","OKE","OLED","OLLI","OMC",
    "ON","ORI","OSK","OVV","OWL","OZK","PARA","PAYC","PB","PCOR",
    "PEN","PII","PJGRF","PKG","PLNT","PNR","PNW","POOL","POST","PPC",
    "PPG","PPL","PRGO","PRI","PRU","PTC","PVH","PWR","PXD","R",
    "RBC","RCL","RCM","RE","REG","RGEN","RKLB","RMBS","RMD","RNR",
    "ROK","ROL","RPM","RRC","RS","RSG","RXO","RYAAY","SAM","SAIA",
    "SBAC","SBNY","SCI","SDHC","SEE","SFM","SIGI","SITE","SJM","SKX",
    "SLGN","SLM","SNA","SNV","SPB","STE","STL","STX","SUI","SWN",
    "SYNA","TDC","TDY","TER","TFX","TGNA","THC","TKO","TKR","TNET",
    "TOST","TPR","TREX","TRGP","TRIP","TRMB","TRN","TRV","TSCO","TTWO",
    "TW","TWLO","TXG","TYL","UAL","UBSI","UDR","UGI","UHS","URI",
    "USFD","UTHR","VFC","VICI","VIRT","VMC","VNO","VRNS","VRSK","VRSN",
    "VST","VTRS","WAB","WAL","WAT","WBS","WCC","WDAY","WEC","WEN",
    "WES","WEX","WH","WHR","WLK","WOLF","WPC","WRB","WRK","WSC",
    "WSM","WSO","WST","WTFC","WTW","WY","X","XEL","XRAY","XYL",
    "YETI","YPF","ZBH","ZBRA","ZG","ZI","ZM","ZS","ZTS","ZWS"
  ]
};

// Flatten to single array and deduplicate
function getFullWatchlist() {
  const all = new Set();
  Object.values(GLOBAL_WATCHLIST).forEach(arr => {
    arr.forEach(t => {
      // Only include valid ticker format (1-5 uppercase letters, optionally with .B)
      const clean = t.trim().toUpperCase();
      if (/^[A-Z]{1,5}(\.[A-Z])?$/.test(clean)) all.add(clean);
    });
  });
  return [...all].sort();
}

// Get count by region
function getRegionCounts() {
  const counts = {};
  Object.entries(GLOBAL_WATCHLIST).forEach(([region, arr]) => {
    counts[region] = arr.length;
  });
  return counts;
}
