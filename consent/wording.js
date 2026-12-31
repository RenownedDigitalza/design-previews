export const VERSION = 'Draft 5';

export const WORDING = {
  promise: "Every answer is your choice. Saying no does not affect your child's place at the school.",
  asks: [
    {
      id: 'website',
      q: 'May we show photos of your child on the school website?',
      facts: [
        ['What', "Photos from school, without your child's name"],
        ['Who sees it', 'Anyone on the internet'],
        ['If you change your mind', 'We take the photos down. Copies other people saved may remain'],
      ],
    },
    {
      id: 'social',
      q: "May we post photos of your child on the school's social media?",
      facts: [
        ['What', "Photos from school, without your child's name"],
        ['Who sees it', 'Anyone, and they can share the photos'],
        ['If you change your mind', 'We delete our posts. Copies other people shared may remain'],
      ],
    },
  ],
  declare: 'I am the parent or legal guardian, and these are my choices.',
  state: 'I state that this form was submitted by me, {who}.',
  keep: 'I agree that the school keeps what I filled in on this form, the date and time, and my IP address as a record.',
  keepPaper: 'I agree that the school keeps this form as a record.',
  notice: [
    ['Who is responsible', 'The Harvest decides how the information is used. Renowned Digital (Pty) Ltd stores it for the school and may only use it on the school’s instruction.'],
    ['Why we ask', 'The law on personal information (POPIA) gives children extra protection, so we need a parent or legal guardian to agree.'],
    ['What we save when you send the form', 'Everything you filled in, the statements you ticked, the wording you were shown, the date and time, and your IP address (the number your internet connection uses). This is our proof of who answered and what they chose. If you do not agree, ask the school office for the paper form.'],
    ['If the form is misused', 'When a form is refused, for example because something was tampered with, we save the date and time, the reason and the IP address.'],
    ['Sent outside South Africa', 'The information is stored in London, in the United Kingdom.'],
    ['If you change your mind', 'Fill in the form again at any time. We follow your new answers from then on, and keep the earlier ones as your previous decision.'],
    ['How long we keep it', 'For as long as the school needs proof of your decisions.'],
    ['Your rights', 'You can ask the school office to see or correct the information, object to how it is used, or ask for it to be deleted. The office will tell you if the school must keep a record as proof.'],
    ['Complaints', 'You can complain to the Information Regulator of South Africa at inforegulator.org.za.'],
  ],
};
