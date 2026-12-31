export const SCHOOL = 'The Harvest';
export const VERSION = 'Draft 4';

const KEEP = 'I agree that the school keeps my name, my answers, the date and time, and my IP address as a record of this form.';
const KEEP_PAPER = 'I agree that the school keeps this form and the answers on it as a record.';

export const WORDINGS = {
  'Draft 4': {
    asks: [
      {
        id: 'app', short: 'School app',
        q: "May we keep your child's details in our school app?",
        facts: [
          ['What', "Name, class, attendance and marks, and your name and contact details"],
          ['Who sees it', 'You and the school staff who need it'],
          ['Where it is kept', 'On a secure server in London, in the United Kingdom'],
        ],
      },
      {
        id: 'gallery', short: 'Gallery', needs: 'app',
        q: "May we put photos of your child in their private gallery?",
        facts: [
          ['What', 'Photos from class, sport and school events'],
          ['Who sees it', 'You and school staff. Other families cannot'],
          ['Where it is kept', 'In the school app, on the same server in London'],
        ],
      },
      {
        id: 'website', short: 'Website',
        q: 'May we show photos of your child on the school website?',
        facts: [
          ['What', "Photos from school, without your child's name"],
          ['Who sees it', 'Anyone on the internet'],
          ['If you change your mind', 'We take the photos down. Copies other people saved may remain'],
        ],
      },
      {
        id: 'social', short: 'Social media',
        q: "May we post photos of your child on the school's social media?",
        facts: [
          ['What', "Photos from school, without your child's name"],
          ['Who sees it', 'Anyone, and they can share the photos'],
          ['If you change your mind', 'We delete our posts. Copies other people shared may remain'],
        ],
      },
    ],
    promise: "Every answer is your choice. Saying no does not affect your child's place at the school.",
    declare: 'I am the parent or legal guardian, and these are my choices.',
    state: 'I state that this form was submitted by me, {who}.',
    keep: KEEP,
    keepPaper: KEEP_PAPER,
    notice: [
      ['Who is responsible', 'The Harvest decides how the information is used. Renowned Digital (Pty) Ltd runs the app for the school and may only use the information on the school’s instruction.'],
      ['Why we ask', 'The law on personal information (POPIA) gives children extra protection, so we need a parent or legal guardian to agree.'],
      ['Sent outside South Africa', 'The app’s information is stored in London, in the United Kingdom.'],
      ['What we save when you open the form', 'Only the date and time. If a link is wrong or the form is misused, we also save the IP address (the number an internet connection uses), to keep the form safe.'],
      ['What we save when you answer', 'With your agreement: your name, your relationship to the child, your choices, your statements, the date and time, your IP address, and the wording you were shown. This is our proof of who answered and what they chose. If you do not agree, ask the school office for the paper form.'],
      ['How long we keep it', 'To be confirmed by the school.'],
      ['Your rights', 'You can see the information, ask us to correct or delete it, and change your answers at any time. Changing an answer does not undo what was done before.'],
      ['Contact', 'The school office. Name, phone number and email address to be added by the school.'],
      ['Complaints', 'You can complain to the Information Regulator of South Africa at inforegulator.org.za.'],
    ],
  },
};

export const NOW = WORDINGS[VERSION];

export const FAMILIES = [
  { code: 'k7m2qx9d', parent: 'Naledi Mokoena', phone: '000 000 0001', kids: [{ id: 'c1', name: 'Amahle', last: 'Mokoena', grade: 'Grade 1' }, { id: 'c2', name: 'Thabo', last: 'Mokoena', grade: 'Grade 3' }] },
  { code: 'p4w8rt3n', parent: 'Johan Botha', phone: '000 000 0002', kids: [{ id: 'c3', name: 'Mia', last: 'Botha', grade: 'Grade R' }] },
  { code: 'z9c5hy6v', parent: 'Priya Naidoo', phone: '000 000 0003', kids: [{ id: 'c4', name: 'Kiaan', last: 'Naidoo', grade: 'Grade 2' }] },
  { code: 'b3f7jk2s', parent: 'Sibusiso Dube', phone: '000 000 0004', kids: [{ id: 'c5', name: 'Lwazi', last: 'Dube', grade: 'Grade R' }, { id: 'c6', name: 'Zanele', last: 'Dube', grade: 'Grade 2' }] },
  { code: 'g6n4vd8m', parent: 'Lerato Sithole', phone: '000 000 0005', kids: [{ id: 'c7', name: 'Karabo', last: 'Sithole', grade: 'Grade 1' }] },
  { code: 't2x9la5c', parent: 'Megan Adams', phone: '000 000 0006', kids: [{ id: 'c8', name: 'Joshua', last: 'Adams', grade: 'Grade 3' }] },
  { code: 'h8r3ws7f', parent: 'Peter Mahlangu', phone: '000 000 0007', kids: [{ id: 'c9', name: 'Bokang', last: 'Mahlangu', grade: 'Grade R' }] },
  { code: 'd5y6mb4k', parent: 'Anele Khumalo', phone: '000 000 0008', kids: [{ id: 'c10', name: 'Nandi', last: 'Khumalo', grade: 'Grade 2' }] },
];

const START = {
  z9c5hy6v: [{ at: '2026-12-29T16:12:00.000Z', name: 'Priya Naidoo', rel: 'Mother', wording: 'Draft 4', ip: '203.0.113.24', state: 'I state that this form was submitted by me, Priya Naidoo, Mother.', keep: KEEP, answers: { c4: { app: 'yes', gallery: 'yes', website: 'yes', social: 'yes' } } }],
  b3f7jk2s: [
    { at: '2026-12-28T09:40:00.000Z', name: 'Sibusiso Dube', rel: 'Father', wording: 'Draft 4', ip: '203.0.113.87', state: 'I state that this form was submitted by me, Sibusiso Dube, Father.', keep: KEEP, answers: { c5: { app: 'yes', gallery: 'yes', website: 'yes', social: 'yes' }, c6: { app: 'yes', gallery: 'yes', website: 'yes', social: 'yes' } } },
    { at: '2026-12-30T18:05:00.000Z', name: 'Sibusiso Dube', rel: 'Father', wording: 'Draft 4', ip: '203.0.113.87', state: 'I state that this form was submitted by me, Sibusiso Dube, Father.', keep: KEEP, answers: { c5: { app: 'yes', gallery: 'yes', website: 'yes', social: 'no' }, c6: { app: 'yes', gallery: 'yes', website: 'yes', social: 'no' } } },
  ],
  t2x9la5c: [{ at: '2026-12-30T07:21:00.000Z', name: 'Megan Adams', rel: 'Legal guardian', wording: 'Draft 4', ip: '203.0.113.142', state: 'I state that this form was submitted by me, Megan Adams, Legal guardian.', keep: KEEP, answers: { c8: { app: 'no', website: 'no', social: 'no' } } }],
  d5y6mb4k: [{ at: '2026-12-30T11:30:00.000Z', name: 'Anele Khumalo', rel: 'Mother', wording: 'Draft 4', ip: '203.0.113.10', state: 'I state that this paper form was added by me, School office.', keep: KEEP_PAPER, paper: { signed: '2026-12-29', by: 'School office' }, answers: { c10: { app: 'yes', gallery: 'yes', website: 'no', social: 'no' } } }],
};

const KEY = 'harvest-consent.3';
const read = () => JSON.parse(localStorage.getItem(KEY)) ?? START;

export const stateFor = who => NOW.state.replace('{who}', () => who);
export const sampleIp = code => `203.0.113.${[...code].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 250, 7) + 1}`;
export const history = code => read()[code] ?? [];
export const latest = code => history(code).at(-1);
export const save = (code, record) => {
  const all = read();
  localStorage.setItem(KEY, JSON.stringify({ ...all, [code]: [...(all[code] ?? []), record] }));
};
export const startOver = () => localStorage.removeItem(KEY);

export const family = code => FAMILIES.find(f => f.code === code);
export const asked = (ask, answers) => !ask.needs || answers?.[ask.needs] === 'yes';
export const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
export const when = iso => new Intl.DateTimeFormat('en-ZA', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Africa/Johannesburg' }).format(new Date(iso));
export const day = date => new Intl.DateTimeFormat('en-ZA', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(date));
export const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Johannesburg' }).format(new Date());
export const answerText = { yes: 'Yes', no: 'No' };
export const facts = ask => `<dl class="facts">${ask.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;
export const mark = v => `<span class="ans ${v ?? 'none'}">${v ? `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="${v === 'yes' ? 'M3 8.5 6.5 12 13 4.5' : 'M4 4l8 8M12 4l-8 8'}"/></svg>` : ''}${answerText[v] ?? 'Not asked'}</span>`;
