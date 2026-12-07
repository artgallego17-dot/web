/* =====================================================================
   ClickSPCeans: SITE CONTENT
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit to change links and text.
   You don't need to touch index.html, css/style.css or js/main.js.

   HOW TO ADD A FACEBOOK LINK
   1. Open the official page on Facebook and copy its link.
   2. Find the page below and paste the link between the quotes of  fb: ''
        before:  fb: '',
        after:   fb: 'https://www.facebook.com/CSPCOfficial',
   3. Save (Ctrl+S). Live Server reloads the site.

   While  fb  is empty (''), the button says "Find on FB" and opens a
   Facebook search using the  search  text instead. Once you paste a
   link, the button says "Open page" and the card gets a ✓ mark.

   RULES SO NOTHING BREAKS
   - Keep the quotes:  fb: 'https://...'
   - Keep the comma at the end of each line.
   - If text contains an apostrophe, put a backslash before it:  'CSPC\'s page'
   ===================================================================== */


/* ---------------------------------------------------------------------
   1. ANNOUNCEMENT BAR (the strip at the very top of the site)
   show:     true = show it, false = hide it
   type:     'info' (gold), 'alert' (red, urgent), 'success' (green)
   link:     where the button goes ('' = no button)
   id:       CHANGE THIS for every new announcement, so people who closed
             the old one will see the new one
   --------------------------------------------------------------------- */
const ANNOUNCEMENT = {
  show: true,
  type: 'info',
  label: 'Notice',
  text: 'Class suspensions and deadlines are posted on official pages first. Follow your college\'s page.',
  link: '#directory',
  linkText: 'Find your college',
  id: 'welcome-2026-12',
};


/* ---------------------------------------------------------------------
   2. QUICK LINKS (the big boxes in "01 — Start here")
   fb:   Facebook page link            url:  any other website link
   size: 'big' or 'wide' makes the box larger (optional)
   --------------------------------------------------------------------- */
const QUICK = [
  {
    title: 'CSPC Official Page',
    desc: 'Main announcements, class suspensions and school-wide updates.',
    fb: '',
    search: 'Camarines Sur Polytechnic Colleges',
    size: 'big', icon: 'school', color: '#ffcc33',
  },
  {
    title: 'Official Website',
    desc: 'cspc.edu.ph',
    url: 'https://cspc.edu.ph',
    icon: 'globe', color: '#21d4fd',
  },
  {
    title: 'Student Council',
    desc: 'SSC updates and events',
    fb: '',
    search: 'CSPC Supreme Student Council',
    icon: 'megaphone', color: '#ff5a5f',
  },
  {
    title: 'Enrollment & Registrar',
    desc: 'Requirements, schedules, TOR and certificates.',
    fb: '',
    search: 'CSPC Registrar',
    size: 'wide', icon: 'file', color: '#7c5cff',
  },
];


/* ---------------------------------------------------------------------
   3. DIRECTORY (every card in "02 — Directory")
   type:     'dept' = College tab, 'office' = Offices tab, 'org' = Organizations tab
   tag:      short name shown on the card (CCS, REG, ...)
   fb:       ← PASTE THE FACEBOOK PAGE LINK HERE
   search:   what to search on Facebook while fb is still empty
   keywords: extra words people might type in the search box
   icon:     monitor, cog, flask, book, chart, pulse, file, cap, chat,
             library, plus, wallet, megaphone, news, school, globe, pin, bell
   color:    the card's accent color
   To add a new page: copy one whole { ... }, block, paste it, and edit it.
   --------------------------------------------------------------------- */
const ITEMS = [

  /* ===== COLLEGES ===== */
  {
    type: 'dept', tag: 'CCS',
    name: 'College of Computer Studies',
    desc: 'BSIT, BSCS, BSIS and more. Lab, org and event updates.',
    fb: '',
    search: 'CSPC College of Computer Studies',
    keywords: 'it cs computer programming',
    icon: 'monitor', color: '#21d4fd',
  },
  {
    type: 'dept', tag: 'CEA',
    name: 'College of Engineering & Architecture',
    desc: 'Civil, Electrical, Mechanical, Electronics and Architecture.',
    fb: '',
    search: 'CSPC College of Engineering',
    keywords: 'engineering architecture ce ee me ece',
    icon: 'cog', color: '#ff8a3d',
  },
  {
    type: 'dept', tag: 'CAS',
    name: 'College of Arts & Sciences',
    desc: 'Sciences, humanities and general education programs.',
    fb: '',
    search: 'CSPC College of Arts and Sciences',
    keywords: 'arts sciences psychology math',
    icon: 'flask', color: '#7c5cff',
  },
  {
    type: 'dept', tag: 'CTDE',
    name: 'College of Technological & Developmental Education',
    desc: 'Future teachers and trainers, your announcements live here.',
    fb: '',
    search: 'CSPC College of Technological and Developmental Education',
    keywords: 'ctde education teacher technological developmental beed bsed btled',
    icon: 'book', color: '#3ddc97',
  },
  {
    type: 'dept', tag: 'CTHBM',
    name: 'College of Tourism, Hospitality, and Business Management',
    desc: 'Tourism, hospitality and business management programs.',
    fb: '',
    search: 'CSPC College of Tourism Hospitality and Business Management',
    keywords: 'cthbm tourism hospitality hotel restaurant business management htm',
    icon: 'chart', color: '#ffcc33',
  },
  {
    type: 'dept', tag: 'CHS',
    name: 'College of Health Sciences',
    desc: 'Nursing and allied health programs.',
    fb: '',
    search: 'CSPC College of Health Sciences',
    keywords: 'health nursing',
    icon: 'pulse', color: '#ff5a5f',
  },

  /* ===== OFFICES ===== */
  {
    type: 'office', tag: 'REG',
    name: 'Office of the Registrar',
    desc: 'Enrollment, grades, TOR, certificates and clearance.',
    fb: '',
    search: 'CSPC Registrar',
    keywords: 'enrollment grades tor records',
    icon: 'file', color: '#7c5cff',
  },
  {
    type: 'office', tag: 'OSA',
    name: 'Office of Student Affairs',
    desc: 'IDs, student concerns and org accreditation.',
    fb: '',
    search: 'CSPC Office of Student Affairs',
    keywords: 'student affairs osa id',
    icon: 'cap', color: '#21d4fd',
  },
  {
    type: 'office', tag: 'GUID',
    name: 'Guidance & Counseling',
    desc: 'Need someone to talk to? Their door is always open.',
    fb: '',
    search: 'CSPC Guidance',
    keywords: 'guidance counseling mental health',
    icon: 'chat', color: '#3ddc97',
  },
  {
    type: 'office', tag: 'LIB',
    name: 'Library',
    desc: 'Books, e-resources and quiet study spaces.',
    fb: '',
    search: 'CSPC Library',
    keywords: 'library books research',
    icon: 'library', color: '#ffcc33',
  },
  {
    type: 'office', tag: 'MED',
    name: 'Medical & Dental Clinic',
    desc: 'Health services and medical certificates.',
    fb: '',
    search: 'CSPC Clinic',
    keywords: 'clinic medical health dental',
    icon: 'plus', color: '#ff5a5f',
  },
  {
    type: 'office', tag: 'SCH',
    name: 'Scholarship Office',
    desc: 'Scholarships, grants and financial assistance.',
    fb: '',
    search: 'CSPC Scholarship',
    keywords: 'scholarship tes grant financial',
    icon: 'wallet', color: '#ff8a3d',
  },

  /* ===== ORGANIZATIONS ===== */
  {
    type: 'org', tag: 'SSC',
    name: 'Supreme Student Council',
    desc: 'The voice of every CSPCean.',
    fb: '',
    search: 'CSPC Supreme Student Council',
    keywords: 'ssc council student government',
    icon: 'megaphone', color: '#ff5a5f',
  },
  {
    type: 'org', tag: 'PUB',
    name: 'Student Publication',
    desc: 'Campus news, features and opinion.',
    fb: '',
    search: 'CSPC student publication',
    keywords: 'publication news journalism',
    icon: 'news', color: '#7c5cff',
  },

];


/* ---------------------------------------------------------------------
   4. COMMUNITY BOARD (the Reddit-style section near the bottom)
   name / tagline:  shown in the board's sidebar
   flairs:          post categories (id = short code, label = what people see)
   rules:           shown in the sidebar
   pinned:          posts that always stay at the top (only you can add these)
   NOTE: until the site is connected to a database, posts people write
         are saved on their own device only.
   --------------------------------------------------------------------- */
const BOARD = {
  name: 'r/CSPCeans',
  tagline: 'Ask questions, share tips and help fellow CSPCeans find their way.',

  flairs: [
    { id: 'question',   label: 'Question',     color: '#21d4fd' },
    { id: 'enrollment', label: 'Enrollment',   color: '#7c5cff' },
    { id: 'tips',       label: 'Tips',         color: '#3ddc97' },
    { id: 'lostfound',  label: 'Lost & Found', color: '#ff8a3d' },
    { id: 'events',     label: 'Events',       color: '#ff5a5f' },
    { id: 'random',     label: 'Random',       color: '#ffcc33' },
  ],

  rules: [
    'Be kind. No bullying, hate or harassment.',
    'Never post personal info: phone numbers, addresses or student IDs.',
    'For official news (suspensions, deadlines), check the official pages.',
    'No spam, scams or selling.',
  ],

  pinned: [
    {
      title: 'Welcome to r/CSPCeans! Read this first',
      body: 'This is a space for CSPCeans to ask questions, share tips and help each other.\n\nPick a flair when you post so people can find it. Be kind, keep it school-related, and never share personal info.\n\nFor official news like class suspensions and deadlines, always check the official pages in the directory above.',
      flair: 'tips',
      author: 'ClickSPCeans',
      date: '2026-12-01',
    },
  ],
};


/* ---------------------------------------------------------------------
   5. THE TEAM (the "Meet the team" section)
   photo:  file inside images/team/ (transparent background, all the same size)
   roles:  one or more positions, each shows as its own tag
   color:  the member's accent color
   --------------------------------------------------------------------- */
const TEAM = {
  name: '404:Found',
  subject: 'CCIT 101',
  section: 'BSIT 1-A',
  members: [
    {
      name: 'Art Michael M. Gallego',
      roles: ['Front-End Developer', 'UI/UX Designer'],
      course: 'BSIT 1-A',
      photo: 'images/team/art-gallego.webp',
      color: '#ffcc33',
    },
    {
      name: 'John Wilson Genio',
      roles: ['QA Tester'],
      course: 'BSIT 1-A',
      photo: 'images/team/john-genio.webp',
      color: '#21d4fd',
    },
    {
      name: 'Sharmaine Montales',
      roles: ['Content Researcher'],
      course: 'BSIT 1-A',
      photo: 'images/team/sharmaine-montales.webp',
      color: '#ff5a5f',
    },
    {
      name: 'Erick Grecia',
      roles: ['Content Writer'],
      course: 'BSIT 1-A',
      photo: 'images/team/erick-grecia.webp',
      color: '#7c5cff',
    },
  ],
};
