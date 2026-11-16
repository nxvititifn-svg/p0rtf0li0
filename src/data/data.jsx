// ================================
// DATA: skills (index.html / about.html)
// ================================
export const skillsData = [
  {
    id: 'ai',
    color: 'blue',
    iconClass: null,  // custom SVG
    iconEmoji: null,
    iconSvg: true,
    title: 'AI & მანქანური სწავლება',
    description: 'Python საფუძვლები, ChatGPT & Claude API ინტეგრაცია, Prompt Engineering',
  },
  {
    id: 'frontend',
    color: 'green',
    iconClass: 'fa-solid fa-code',
    iconEmoji: null,
    iconSvg: false,
    title: 'Frontend დეველოპმენტი',
    description: 'HTML5 (სემანტიკური მარკირება), CSS3 (საბაზისო სტილები), JavaScript (საფუძვლები)',
  },
  {
    id: 'tools',
    color: 'yellow',
    iconClass: null,
    iconEmoji: '🛠️',
    iconSvg: false,
    title: 'ინსტრუმენტები & გარემო',
    description: 'Visual Studio Code, Git, GitHub, Google Colab',
  },
  {
    id: 'soft',
    color: 'purple',
    iconClass: null,
    iconEmoji: '💡',
    iconSvg: false,
    title: 'ზოგადი უნარები',
    description: 'ალგორითმული აზროვნება, პრობლემების გადაჭრა, გუნდური მუშაობა',
  },
];

// ================================
// DATA: skills matrix (about.html table)
// ================================
export const skillsMatrixData = [
  { area: 'ვებ-დეველოპმენტი', tech: 'HTML5',              levelBadge: 'green',  level: 'კარგი',    what: 'გვერდის სწორი და სუფთა სემანტიკური სტრუქტურის აწყობა' },
  { area: 'ვებ-დეველოპმენტი', tech: 'CSS3',               levelBadge: 'yellow', level: 'საბაზისო', what: 'ელემენტების სტილიზაცია, ფერები, მარტივი განლაგება' },
  { area: 'პროგრამირება & AI', tech: 'Python',             levelBadge: 'blue',   level: 'საშუალო',  what: 'მარტივი ლოგიკა, ალგორითმები, ავტომატიზაცია' },
  { area: 'AI ხელსაწყოები',   tech: 'Prompt Engineering', levelBadge: 'purple', level: 'კარგი',    what: 'ეფექტური მოთხოვნების შედგენა AI მოდელებისთვის' },
  { area: 'ხელსაწყოები',       tech: 'Git & GitHub',       levelBadge: 'yellow', level: 'საბაზისო', what: 'პროექტების ატვირთვა და ვერსიების მართვა' },
];

// ================================
// DATA: goals (about.html)
// ================================
export const goalsData = [
  { id: 1, color: 'blue',   text: <>ღრმად შევისწავლო <strong>Machine Learning (მანქანური სწავლება)</strong> და მონაცემთა ანალიზი.</> },
  { id: 2, color: 'green',  text: 'შევქმნა ქართულენოვანი AI ასისტენტი, რომელიც თანატოლებს დაეხმარება სკოლის საგნების მომზადებაში.' },
  { id: 3, color: 'yellow', text: 'მონაწილეობა მივიღო სასკოლო და ახალგაზრდულ ჰაკათონებში.' },
  { id: 4, color: 'purple', text: 'მომავალში გავხდე წარმატებული AI ინჟინერი.' },
];

// ================================
// DATA: FAQ (about.html)
// ================================
export const faqData = [
  {
    id: 'faq1',
    question: 'რამდენი წლის ხარ და რომელ კლასში სწავლობ?',
    answer: 'ვარ 15 წლის და ვსწავლობ მე-10 კლასში.',
  },
  {
    id: 'faq2',
    question: 'რომელი პროგრამირების ენით დაიწყე სწავლა?',
    answer: 'პირველად დავიწყე Python-ის საფუძვლებით, რადგან ის ძალიან მარტივი და მოსახერხებელია დამწყებთათვის და განსაკუთრებით AI მიმართულებით.',
  },
  {
    id: 'faq3',
    question: 'რატომ გადაწყვიტე HTML-ით პორტფოლიოს შექმნა?',
    answer: 'HTML არის ვების საფუძველი. სემანტიკური თეგების სწორად გამოყენება აუცილებელია ნებისმიერი დეველოპერისთვის, რათა კოდი იყოს გასაგები, ხელმისაწვდომი და საძიებო სისტემებისთვის კარგად წაკითხვადი.',
  },
];

// ================================
// DATA: experience / timeline (index.html)
// ================================
export const experienceData = [
  {
    id: 'school',
    color: 'blue',
    title: 'სასკოლო განათლება',
    period: '2017 – დღემდე',
    periodDt: '2017/2026',
    text: 'ვსწავლობ სკოლაში (მე-10 კლასი). აქტიურად ვარ ჩართული მათემატიკისა და ინფორმატიკის სასკოლო კლუბებში.',
  },
  {
    id: 'courses',
    color: 'green',
    title: 'პროგრამირებისა და AI-ს კურსები',
    period: '2024 – 2025',
    periodDt: '2024/2025',
    text: 'გავიარე ვებ-პროგრამირების (HTML/CSS) და პითონის საფუძვლების პრაქტიკული კურსი. ვმუშაობდი მარტივი ჩატბოტებისა და ვებ-გვერდების აწყობაზე.',
  },
];

// ================================
// DATA: projects (projects.html)
// ================================
export const projectsData = [
  {
    id: 1,
    color: 'blue',
    btnColor: 'blue',
    title: '1. სასკოლო AI დამხმარე (School AI Assistant)',
    date: 'ოქტომბერი 2025',
    dateTime: '2025-10',
    categoryBadge: 'blue',
    category: 'AI / Python',
    description: 'პითონზე შექმნილი დამხმარე ბოტი, რომელიც იყენებს ხელოვნური ინტელექტის API-ს. ბოტს შეუძლია მოსწავლეს მარტივი ენით აუხსნას რთული მათემატიკური ფორმულები, დაეხმაროს ისტორიული თარიღების დამახსოვრებაში და შეუდგინოს სავარჯიშო ტესტები.',
    tech: [
      { label: 'Python', variant: 'blue' },
      { label: 'OpenAI API', variant: 'purple' },
      { label: 'Streamlit', variant: 'yellow' },
      { label: 'JSON', variant: 'green' },
    ],
    link: 'https://github.com',
    linkLabel: 'კოდი GitHub-ზე →',
    linkExternal: true,
  },
  {
    id: 2,
    color: 'green',
    btnColor: 'green',
    title: '2. ჭკვიანი ვიქტორინა (AI Quiz Generator)',
    date: 'ივნისი 2025',
    dateTime: '2025-06',
    categoryBadge: 'green',
    category: 'ვებ-დეველოპმენტი',
    description: 'ინტერაქტიული ვიქტორინის ვებ-გვერდი, სადაც მომხმარებელი ირჩევს თემას (მაგ. ბიოლოგია, ასტრონომია, გეოგრაფია), ხოლო AI-ს მიერ წინასწარ გენერირებული კითხვარით ამოწმებს საკუთარ ცოდნას და იღებს შედეგების შეფასებას.',
    tech: [
      { label: 'HTML5', variant: 'green' },
      { label: 'CSS3', variant: 'blue' },
      { label: 'JavaScript', variant: 'yellow' },
    ],
    link: 'https://github.com',
    linkLabel: 'კოდი GitHub-ზე →',
    linkExternal: true,
  },
  {
    id: 3,
    color: 'yellow',
    btnColor: 'yellow',
    title: '3. პერსონალური სემანტიკური პორტფოლიო',
    date: 'ოქტომბერი 2026',
    dateTime: '2026-10',
    categoryBadge: 'yellow',
    category: 'Frontend (HTML5)',
    description: 'მრავალგვერდიანი პერსონალური პორტფოლიო, შექმნილი სუფთა HTML-ის და სემანტიკური თეგების (header, nav, main, section, article, figure, table, form, footer) გამოყენებით.',
    tech: [
      { label: 'Semantic HTML5', variant: 'yellow' },
      { label: 'Accessible Web Standards', variant: 'green' },
      { label: 'Noto Serif Typography', variant: 'blue' },
    ],
    link: '/',
    linkLabel: 'მთავარ გვერდზე დაბრუნება →',
    linkExternal: false,
  },
];

// ================================
// DATA: contact info (contact.html)
// ================================
export const contactInfoData = [
  { id: 'name',     color: 'blue',   label: 'სახელი და გვარი', value: 'დიტო მერებაშვილი',              href: null },
  { id: 'age',      color: 'yellow', label: 'ასაკი',           value: '15 წლის',                       href: null },
  { id: 'email',    color: 'green',  label: 'ელ-ფოსტა',        value: 'dito.merebashvili@example.com', href: 'mailto:dito.merebashvili@example.com' },
  { id: 'phone',    color: 'blue',   label: 'ტელეფონი',        value: '+995 555 00 00 00',              href: 'tel:+995555000000' },
  { id: 'location', color: 'purple', label: 'მდებარეობა',      value: 'თბილისი, საქართველო',           href: null },
];
