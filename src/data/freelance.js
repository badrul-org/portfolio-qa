export const FREELANCE_PROJECTS = [
  {
    title: 'DealMachine Property Scraper',
    platform: 'Upwork',
    client: 'Real Estate Lead Generation · USA',
    period: '2024',
    description:
      'Playwright automation that authenticates into DealMachine, navigates property listings, and extracts owner contact data at scale. Replaced a daily manual copy-paste workflow and syncs every scraped record into a Google Sheet in real time.',
    approach:
      'Playwright handled the JS-rendered SPA reliably where plain HTTP requests failed. Implemented incremental sync — each run checks existing Sheet rows to avoid duplicates. OAuth2 service account authentication keeps the pipeline fully unattended.',
    stats: [
      { value: '500+', label: 'Leads / run' },
      { value: '95%', label: 'Time saved' },
      { value: 'Live', label: 'Sheets sync' },
    ],
    tags: ['Playwright', 'Python', 'Google Sheets API', 'OAuth2'],
    github: null,
    accent: 'primary',
  },
  {
    title: 'Google Maps Lead Generator',
    platform: 'Upwork',
    client: 'Healthcare Provider Data · USA',
    period: '2024',
    description:
      'Scraped clinic and healthcare provider listings from Google Maps by location keyword — extracting business names, addresses, phone numbers, websites, and star ratings. Delivered structured output directly to Google Sheets ready for the client\'s outreach team.',
    approach:
      'Combined the Maps JavaScript API with Selenium for cases where data was rendered client-side. Rate limiting and randomised delays ensured uninterrupted multi-hour runs. Output schema matched exactly what the CRM import expected.',
    stats: [
      { value: '1,200+', label: 'Providers scraped' },
      { value: '8', label: 'States covered' },
      { value: '6', label: 'Data fields per record' },
    ],
    tags: ['Python', 'Selenium', 'Google Maps', 'Google Sheets API'],
    github: null,
    accent: 'secondary',
  },
  {
    title: 'Multi-Threaded Inspection Bot',
    platform: 'Upwork',
    client: 'Property Management · Australia',
    period: '2024',
    description:
      'Selenium automation querying an Online RME (routine maintenance & inspection) database for property inspection records across hundreds of addresses simultaneously. Multi-threaded architecture cut end-to-end lookup time by ~80% versus sequential execution.',
    approach:
      'Python ThreadPoolExecutor distributed addresses across concurrent browser sessions. Each thread managed its own WebDriver instance with staggered start times to avoid detection. Results were merged, deduplicated, and exported to CSV for the property manager\'s reporting workflow.',
    stats: [
      { value: '300+', label: 'Addresses / batch' },
      { value: '80%', label: 'Faster than sequential' },
      { value: '4', label: 'Parallel threads' },
    ],
    tags: ['Selenium', 'Python', 'ThreadPoolExecutor', 'CSV Export'],
    github: null,
    accent: 'tertiary',
  },
  {
    title: 'Customer Lookup Dashboard',
    platform: 'Upwork',
    client: 'Field Sales Operations · USA',
    period: '2023',
    description:
      'Flask web application providing address validation, sales tax rate lookup by jurisdiction, PDF report generation, and CRM integration — used daily by a field sales team to qualify leads on-site without accessing raw databases.',
    approach:
      'Flask REST backend exposes clean endpoints consumed by a minimal frontend. ReportLab generates branded PDF summaries per customer. Tax rate data is cached locally to avoid third-party API rate limits during high-volume lookup sessions.',
    stats: [
      { value: '3', label: 'Integrated APIs' },
      { value: 'PDF', label: 'Instant reports' },
      { value: '<1s', label: 'Avg response time' },
    ],
    tags: ['Flask', 'Python', 'ReportLab', 'REST API'],
    github: null,
    accent: 'primary',
  },
  {
    title: 'Flight Price Monitor',
    platform: 'Upwork',
    client: 'Travel Deals Tracking · EU',
    period: '2024',
    description:
      'Automated flight deal tracker using the Tequila.kiwi API. Reads search criteria (routes, dates, cabin class) from a Google Sheet, fires API requests across all date combinations, calculates layover durations from UTC timestamps, and writes price and route data back into the same Sheet.',
    approach:
      'Google Sheets served as both the config interface and the live results dashboard — no extra UI needed. JSON responses were archived to disk so historical price trends could be replayed. Layover logic handled 1–5 connecting airlines with variable stop counts.',
    stats: [
      { value: '60+', label: 'Date combos per run' },
      { value: '5', label: 'Max connections parsed' },
      { value: 'Daily', label: 'Scheduled runs' },
    ],
    tags: ['Python', 'Tequila.kiwi API', 'Google Sheets API', 'gspread'],
    github: null,
    accent: 'secondary',
  },
  {
    title: 'Property Data Deduplication Pipeline',
    platform: 'Upwork',
    client: 'Real Estate Data Ops · Australia',
    period: '2024',
    description:
      'Python pipeline merging property datasets from multiple Excel sources, deduplicating on composite keys (address + parcel ID), and producing a single clean export ready for CRM import. Eliminated manual spreadsheet reconciliation that was taking the client hours per week.',
    approach:
      'Pandas handled multi-file merge with configurable key columns. Conflict resolution rules (prefer most recent record, flag contradictions) were extracted into a config dict so the client could adjust without touching code. Output included a diff report showing what changed.',
    stats: [
      { value: '10+', label: 'Source files merged' },
      { value: '40%', label: 'Duplicate rate found' },
      { value: '3hrs', label: 'Saved per week' },
    ],
    tags: ['Python', 'Pandas', 'openpyxl', 'Data Cleaning'],
    github: null,
    accent: 'tertiary',
  },
  {
    title: 'BIOTE Healthcare Provider Scraper',
    platform: 'Fiverr',
    client: 'Healthcare Directory Data · USA',
    period: '2024',
    description:
      'Multi-stage Selenium pipeline scraping bioidentical hormone therapy provider directories across all 50 US states. Built a proxy rotation layer using WebShare.io authenticated proxies to avoid IP bans during extended scraping sessions. Final output is a structured CSV of provider names, full addresses, and phone numbers.',
    approach:
      'Stage 1 extracts state landing URLs; Stage 2 paginates city/provider listings; Stage 3 visits each provider detail page and parses address components with fallback regex for inconsistent HTML formats. Custom Chrome extension injected proxy credentials per session.',
    stats: [
      { value: '50', label: 'States covered' },
      { value: '2,000+', label: 'Providers extracted' },
      { value: 'Rotating', label: 'Proxy layer' },
    ],
    tags: ['Selenium', 'Python', 'BeautifulSoup', 'Proxy Rotation'],
    github: null,
    accent: 'primary',
  },
  {
    title: 'ARAG-Bau E-commerce Scraper',
    platform: 'Fiverr',
    client: 'Machinery Parts Catalogue · Switzerland',
    period: '2023',
    description:
      'Selenium bot automating Brand/Model dropdown selections on a Magento-powered machinery parts site (arag-bau.ch), then parsing each product detail page for SKU, price, specifications table, and full image gallery URLs. Delivered 16 product category exports to Excel.',
    approach:
      'Dropdown IDs were pre-extracted into an input Excel file to drive the automation. Product images were pulled from embedded Magento JSON blobs in page scripts rather than the DOM, which gave direct CDN URLs without a second request. Each run resumes from the last processed row to handle interruptions.',
    stats: [
      { value: '16', label: 'Categories scraped' },
      { value: '500+', label: 'SKUs extracted' },
      { value: '8', label: 'Fields per product' },
    ],
    tags: ['Selenium', 'Python', 'JSON Parsing', 'openpyxl'],
    github: null,
    accent: 'secondary',
  },
  {
    title: 'ABN Business Registry Lookup',
    platform: 'Fiverr',
    client: 'Business Compliance Data · Australia',
    period: '2023',
    description:
      'Batch processor reading a list of Australian Business Numbers (ABNs) from Excel, querying the ABR (Australian Business Register) for each, and extracting company name, registration status, ASIC number, and entity type. Wrote enriched records back to a new Excel file.',
    approach:
      'Requests + BeautifulSoup handled the ABR table parsing. ASIC numbers required a separate regex pass on raw HTML as they weren\'t in a consistent element. Exponential backoff on 429 responses kept the batch running overnight without manual intervention.',
    stats: [
      { value: '400+', label: 'ABNs processed' },
      { value: '5', label: 'Fields extracted' },
      { value: 'Auto-retry', label: 'On rate limits' },
    ],
    tags: ['Python', 'Requests', 'BeautifulSoup', 'Regex'],
    github: null,
    accent: 'tertiary',
  },
  {
    title: 'Bookmark Manager — Web & Desktop',
    platform: 'Fiverr',
    client: 'Productivity Tool · Remote Client',
    period: '2023',
    description:
      'Dual-implementation bookmark organiser shipped as both a Flask web app and a Tkinter desktop GUI. Imports Netscape-format bookmark HTML exports from any browser, deduplicates by URL, sorts alphabetically, adds separators, and exports a clean standard HTML file ready to re-import.',
    approach:
      'Shared parsing/processing logic was extracted into a core module consumed by both interfaces. BeautifulSoup handled Netscape HTML quirks. The client chose to ship the Tkinter version for offline use — the Flask version became an internal team tool.',
    stats: [
      { value: '2', label: 'Interfaces (Web + Desktop)' },
      { value: 'Any browser', label: 'Import support' },
      { value: '100%', label: 'Offline capable' },
    ],
    tags: ['Flask', 'Tkinter', 'Python', 'BeautifulSoup'],
    github: null,
    accent: 'primary',
  },
  {
    title: 'LexPressProperty Real Estate Scraper',
    platform: 'Fiverr',
    client: 'Real Estate Leads · Mauritius',
    period: '2023',
    description:
      'Paginated scraper for lexpressproperty.com extracting property listings with full seller contact details — phone numbers, mobile numbers, and WhatsApp contacts stored in custom HTML data attributes. Iterated hundreds of listing pages and deduplicated records across multiple runs.',
    approach:
      'Contact numbers were stored in non-standard data-* attributes, not visible text — standard scraping would have missed them entirely. User-agent spoofing handled bot detection. A separate deduplication pass merged multiple output Excel files from incremental runs into a single clean dataset.',
    stats: [
      { value: '800+', label: 'Listings scraped' },
      { value: '3', label: 'Contact fields per listing' },
      { value: 'Multi-run', label: 'Dedup pipeline' },
    ],
    tags: ['Python', 'Requests', 'BeautifulSoup', 'Pandas'],
    github: null,
    accent: 'secondary',
  },
  {
    title: 'WeShare Mauritius Property Scraper',
    platform: 'Fiverr',
    client: 'Real Estate Leads · Mauritius',
    period: '2023',
    description:
      'Scraper for weshare.mu property listings with pagination support, extracting owner names, locations, and all contact numbers including WhatsApp. Phone numbers were buried inside WhatsApp API redirect URLs — required regex extraction to surface the actual digits.',
    approach:
      'Listings had between 1–4 contact buttons per page with inconsistent structures. Conditional logic handled variable button counts cleanly. WhatsApp numbers were parsed from `wa.me/` URLs using a targeted regex pattern. Results exported to Excel in batches with automatic file rotation at 500 records.',
    stats: [
      { value: '600+', label: 'Properties scraped' },
      { value: '4', label: 'Contact types extracted' },
      { value: 'Regex', label: 'WhatsApp number parse' },
    ],
    tags: ['Python', 'Requests', 'BeautifulSoup', 'Regex'],
    github: null,
    accent: 'tertiary',
  },
];
