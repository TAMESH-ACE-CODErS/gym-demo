/**
 * White-label engine.
 * One deployed URL can be personalised per prospect with query params:
 * ?gym=Alpha+Fitness&area=Pratap+Nagar&phone=919876543210&city=Nagpur
 */

export type BillingCycle = 'monthly' | 'quarterly' | 'annual';
export type ProgramCategory =
  | 'Strength & Hypertrophy'
  | 'Functional & HIIT'
  | 'Personal Training'
  | 'Group Studio';
export type Batch = 'Morning' | 'Evening' | 'Ladies Special';
export type Day = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';

export interface Plan {
  id: string;
  name: string;
  tagline: string;
  prices: Record<BillingCycle, number>;
  features: string[];
  bestFor: string;
  popular?: boolean;
}

export interface Program {
  id: string;
  title: string;
  category: ProgramCategory;
  description: string;
  duration: string;
  intensity: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  coach: string;
  image: string;
  tag: string;
}

export interface Trainer {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experience: string;
  image: string;
  quote: string;
}

export interface Transformation {
  id: string;
  name: string;
  metric: string;
  detail: string;
  weeks: string;
  beforeImage: string;
  afterImage: string;
  note: string;
}

export interface Review {
  id: string;
  name: string;
  initials: string;
  rating: number;
  text: string;
  meta: string;
}

export interface ScheduleSlot {
  id: string;
  day: Day;
  batch: Batch;
  time: string;
  className: string;
  coach: string;
  spots: number;
  capacity: number;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface Stat {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  note: string;
}

export interface GymConfig {
  gymName: string;
  tagline: string;
  city: string;
  area: string;
  address: string;
  whatsappNumber: string;
  displayPhone: string;
  timings: string;
  marquee: string[];
  stats: Stat[];
  plans: Plan[];
  programs: Program[];
  trainers: Trainer[];
  transformations: Transformation[];
  reviews: Review[];
  schedule: ScheduleSlot[];
  faqs: Faq[];
}

const img = (id: string, width = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`;

const IMAGES = {
  hero: img('photo-1534438327276-14e5300c3a48', 2000),
  strength: img('photo-1517836357463-d25dfeac3438'),
  hypertrophy: img('photo-1571019613454-1cb2f99b2d8b'),
  functional: img('photo-1518611012118-696072aa579a'),
  hiit: img('photo-1540497077202-7c8a3999166f'),
  personal: img('photo-1571019614242-c5c5dee9f50b'),
  nutrition: img('photo-1490645935967-10de6ba17061'),
  studio: img('photo-1552196563-55cd4e45efb3'),
  coach1: img('photo-1583454110551-21f2fa2afe61', 600),
  coach2: img('photo-1594381898411-846e7d193883', 600),
  coach3: img('photo-1534258936925-c58bed479fcb', 600),
  coach4: img('photo-1544717305-2782549b5136', 600),
  transformA: img('photo-1534438327276-14e5300c3a48', 600),
  transformB: img('photo-1517836357463-d25dfeac3438', 600),
  transformC: img('photo-1552196563-55cd4e45efb3', 600),
  transformD: img('photo-1571019614242-c5c5dee9f50b', 600),
};

const programs: Program[] = [
  {
    id: 'strength-foundations',
    title: 'Strength Foundations',
    category: 'Strength & Hypertrophy',
    description: 'Build an unbreakable base with progressive barbell loading and precise technique coaching.',
    duration: '60 MIN / 4x WEEK',
    intensity: 'Beginner',
    coach: 'Arjun Mehta',
    image: IMAGES.strength,
    tag: 'BEST FOR BEGINNERS',
  },
  {
    id: 'hypertrophy-lab',
    title: 'Hypertrophy Lab',
    category: 'Strength & Hypertrophy',
    description: 'Science-backed volume, rest and mind-muscle connection for visible, measured muscle growth.',
    duration: '75 MIN / 5x WEEK',
    intensity: 'Intermediate',
    coach: 'Vikram Sethi',
    image: IMAGES.hypertrophy,
    tag: 'MUSCLE GAIN',
  },
  {
    id: 'power-prep',
    title: 'Powerlifting Prep',
    category: 'Strength & Hypertrophy',
    description: 'Squat, bench and deadlift specific programming with competition-grade recovery protocols.',
    duration: '90 MIN / 4x WEEK',
    intensity: 'Advanced',
    coach: 'Arjun Mehta',
    image: IMAGES.strength,
    tag: 'LIFT HEAVIER',
  },
  {
    id: 'hiit-engine',
    title: 'HIIT Engine',
    category: 'Functional & HIIT',
    description: 'Short, brutal intervals that spike your metabolism and keep burning long after you leave.',
    duration: '45 MIN / 3x WEEK',
    intensity: 'Advanced',
    coach: 'Neha Rao',
    image: IMAGES.hiit,
    tag: 'FAT LOSS',
  },
  {
    id: 'functional-movement',
    title: 'Functional Movement',
    category: 'Functional & HIIT',
    description: 'Mobility, stability and real-world strength that makes everyday movement feel effortless.',
    duration: '50 MIN / 3x WEEK',
    intensity: 'Beginner',
    coach: 'Neha Rao',
    image: IMAGES.functional,
    tag: 'MOVE BETTER',
  },
  {
    id: 'one-on-one',
    title: '1:1 Transformation',
    category: 'Personal Training',
    description: 'A private coach, a plan built around your body, and weekly check-ins that keep you honest.',
    duration: '60 MIN / PRIVATE',
    intensity: 'All Levels',
    coach: 'Vikram Sethi',
    image: IMAGES.personal,
    tag: 'FULLY CUSTOM',
  },
  {
    id: 'nutrition-reset',
    title: 'Nutrition Reset',
    category: 'Personal Training',
    description: 'Macro coaching, habit stacking and a sustainable diet you can actually follow on weekdays.',
    duration: '45 MIN / WEEKLY',
    intensity: 'All Levels',
    coach: 'Priya Nair',
    image: IMAGES.nutrition,
    tag: 'DIET COACHING',
  },
  {
    id: 'studio-flow',
    title: 'Studio Flow',
    category: 'Group Studio',
    description: 'High-energy group classes built around rhythm, community and serious endorphins.',
    duration: '50 MIN / DAILY',
    intensity: 'Intermediate',
    coach: 'Priya Nair',
    image: IMAGES.studio,
    tag: 'GROUP ENERGY',
  },
];

const trainers: Trainer[] = [
  {
    id: 'arjun',
    name: 'Arjun Mehta',
    role: 'Head of Strength',
    specialty: 'Powerlifting · Barbell Technique',
    experience: '11 YRS COACHING',
    image: IMAGES.coach1,
    quote: 'Technique first. Weight second. The numbers take care of themselves.',
  },
  {
    id: 'neha',
    name: 'Neha Rao',
    role: 'Functional Lead',
    specialty: 'HIIT · Mobility · Conditioning',
    experience: '8 YRS COACHING',
    image: IMAGES.coach2,
    quote: 'You do not need more motivation. You need a better plan.',
  },
  {
    id: 'vikram',
    name: 'Vikram Sethi',
    role: 'Transformation Coach',
    specialty: 'Hypertrophy · Body Recomposition',
    experience: '9 YRS COACHING',
    image: IMAGES.coach3,
    quote: 'We measure progress in habits, then watch the mirror catch up.',
  },
  {
    id: 'priya',
    name: 'Priya Nair',
    role: 'Studio & Nutrition',
    specialty: 'Yoga · Group Flow · Macros',
    experience: '7 YRS COACHING',
    image: IMAGES.coach4,
    quote: 'Strong bodies are built in the kitchen and proven in the studio.',
  },
];

const transformations: Transformation[] = [
  {
    id: 't1',
    name: 'Rahul S.',
    metric: '-14 KG',
    detail: 'Fat loss + strength retained',
    weeks: '16 WEEKS',
    beforeImage: IMAGES.transformA,
    afterImage: IMAGES.transformB,
    note: 'Trainee #1,042',
  },
  {
    id: 't2',
    name: 'Sneha P.',
    metric: '+6 KG',
    detail: 'Lean muscle gained',
    weeks: '20 WEEKS',
    beforeImage: IMAGES.transformC,
    afterImage: IMAGES.transformD,
    note: 'Trainee #1,187',
  },
  {
    id: 't3',
    name: 'Amit K.',
    metric: '-11 CM',
    detail: 'Waist circumference',
    weeks: '12 WEEKS',
    beforeImage: IMAGES.transformB,
    afterImage: IMAGES.transformA,
    note: 'Trainee #1,309',
  },
  {
    id: 't4',
    name: 'Divya R.',
    metric: '2x',
    detail: 'Strength baseline',
    weeks: '24 WEEKS',
    beforeImage: IMAGES.transformD,
    afterImage: IMAGES.transformC,
    note: 'Trainee #1,456',
  },
];

const reviews: Review[] = [
  {
    id: 'r1',
    name: 'Kunal Wagh',
    initials: 'KW',
    rating: 5,
    text: 'The coaching is genuinely personal. My squat went up 30 kg and my waist went down. Never thought both could happen together.',
    meta: 'Member since 2023',
  },
  {
    id: 'r2',
    name: 'Ritu Deshmukh',
    initials: 'RD',
    rating: 5,
    text: 'Ladies batch is comfortable, clean and seriously effective. The trainers actually correct your form instead of just counting reps.',
    meta: 'Member since 2024',
  },
  {
    id: 'r3',
    name: 'Sameer Joshi',
    initials: 'SJ',
    rating: 5,
    text: 'Best equipment in this area, zero waiting for machines, and the 5:30 AM batch is always buzzing. Booked my annual plan on day one.',
    meta: 'Member since 2022',
  },
  {
    id: 'r4',
    name: 'Ananya Kulkarni',
    initials: 'AK',
    rating: 5,
    text: 'The diet guidance changed everything. First time I have understood what to eat instead of guessing. Highly recommend the trial.',
    meta: 'Member since 2024',
  },
];

const days: Day[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const sessionTemplates: Record<Batch, Array<Omit<ScheduleSlot, 'id' | 'day' | 'batch'>>> = {
  Morning: [
    { time: '05:30 – 06:30', className: 'Strength Foundations', coach: 'Arjun Mehta', spots: 4, capacity: 12 },
    { time: '06:30 – 07:20', className: 'HIIT Engine', coach: 'Neha Rao', spots: 2, capacity: 10 },
    { time: '07:30 – 08:15', className: 'Studio Flow', coach: 'Priya Nair', spots: 6, capacity: 14 },
  ],
  Evening: [
    { time: '17:00 – 18:00', className: 'Hypertrophy Lab', coach: 'Vikram Sethi', spots: 3, capacity: 12 },
    { time: '18:15 – 19:00', className: 'Functional Movement', coach: 'Neha Rao', spots: 5, capacity: 12 },
    { time: '19:15 – 20:15', className: 'Powerlifting Prep', coach: 'Arjun Mehta', spots: 1, capacity: 8 },
    { time: '20:30 – 21:15', className: 'Studio Flow', coach: 'Priya Nair', spots: 7, capacity: 14 },
  ],
  'Ladies Special': [
    { time: '07:00 – 07:50', className: 'Women’s Strength', coach: 'Priya Nair', spots: 3, capacity: 10 },
    { time: '11:00 – 11:45', className: 'Core & Mobility', coach: 'Neha Rao', spots: 6, capacity: 10 },
    { time: '18:00 – 18:50', className: 'Fat Burn Circuit', coach: 'Neha Rao', spots: 2, capacity: 12 },
  ],
};

const schedule: ScheduleSlot[] = days.flatMap((day, dayIndex) =>
  (Object.keys(sessionTemplates) as Batch[]).flatMap((batch) =>
    sessionTemplates[batch].map((session, sessionIndex) => ({
      ...session,
      id: `${day}-${batch}-${sessionIndex}`,
      day,
      batch,
      spots: Math.max(1, (session.spots + dayIndex + sessionIndex) % (session.capacity + 1)),
    })),
  ),
);

const plans: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'Your first step, done right.',
    prices: { monthly: 1499, quarterly: 3999, annual: 12999 },
    features: [
      'Unlimited gym floor access',
      '2 group classes per week',
      'Fitness assessment + BMI',
      'Locker & shower access',
    ],
    bestFor: 'Getting started',
  },
  {
    id: 'pro',
    name: 'Pro Transformation',
    tagline: 'The plan that changes the picture.',
    prices: { monthly: 2499, quarterly: 6999, annual: 19999 },
    features: [
      'Everything in Starter',
      'Personalised training plan',
      'Nutrition & macro coaching',
      'Weekly progress check-ins',
      'Priority batch booking',
    ],
    bestFor: 'Fat loss & muscle gain',
    popular: true,
  },
  {
    id: 'elite',
    name: 'Elite 1-on-1',
    tagline: 'A coach in your corner, every session.',
    prices: { monthly: 4999, quarterly: 13999, annual: 39999 },
    features: [
      'Everything in Pro',
      'Dedicated 1-on-1 coach',
      'Private training sessions',
      'Custom diet + recovery plan',
      '24/7 coach WhatsApp access',
    ],
    bestFor: 'Fastest results',
  },
];

const faqs: Faq[] = [
  {
    question: 'Do I need prior gym experience?',
    answer: 'Not at all. Every new member starts with a free movement assessment and a coach who builds your first week around your current level.',
  },
  {
    question: 'What should I bring to my free trial?',
    answer: 'Just comfortable training clothes, shoes and a water bottle. We provide towels, lockers and all equipment for your trial session.',
  },
  {
    question: 'Can I switch my batch later?',
    answer: 'Yes. Batch changes are free with a 12-hour notice, subject to availability in the new slot.',
  },
  {
    question: 'Is nutrition coaching included?',
    answer: 'Starter includes a one-time assessment. Pro and Elite include ongoing macro targets and weekly check-ins with your coach.',
  },
  {
    question: 'How do I claim the free 1-day trial?',
    answer: 'Fill the trial pass form (takes under 30 seconds), and our team confirms your slot on WhatsApp the same day.',
  },
];

const stats: Stat[] = [
  { value: 12000, suffix: '+', label: 'SQ FT TRAINING FLOOR', note: 'Space to move, lift and breathe' },
  { value: 50, suffix: '+', label: 'PRO MACHINES', note: 'No queues. No excuses.' },
  { value: 4.9, decimals: 1, suffix: '★', label: 'GOOGLE RATING', note: 'Verified member reviews' },
  { value: 1200, suffix: '+', label: 'TRANSFORMATIONS', note: 'Real members, real results' },
];

const marquee = [
  'STRENGTH',
  'HYPERTROPHY',
  'CONDITIONING',
  'PERSONAL COACHING',
  'NUTRITION',
  'FUNCTIONAL TRAINING',
  'DIScipline',
  'RESULTS',
];

function cleanParam(value: string | null, maxLength = 90): string | undefined {
  if (!value) return undefined;
  const cleaned = value
    .replace(/[\u0000-\u001F\u007F<>]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
  return cleaned.length > 1 ? cleaned : undefined;
}

function digitsOnly(value: string | null): string | undefined {
  if (!value) return undefined;
  const digits = value.replace(/\D/g, '');
  return digits.length >= 8 ? digits.slice(0, 15) : undefined;
}

function prettyPhone(digits: string): string {
  if (digits.length === 10) return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
  if (digits.length === 12 && digits.startsWith('91')) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  return `+${digits}`;
}

export function buildGymConfig(search: string = typeof window === 'undefined' ? '' : window.location.search): GymConfig {
  const params = new URLSearchParams(search);
  const phone = digitsOnly(params.get('phone') ?? params.get('whatsappNumber'));
  const gymName = cleanParam(params.get('gym') ?? params.get('gymName'), 48) ?? 'APEX IRON STUDIO';
  const area = cleanParam(params.get('area'), 48) ?? 'Central Avenue';
  const city = cleanParam(params.get('city'), 40) ?? 'Nagpur';
  const whatsappNumber = phone ?? '919876543210';

  return {
    gymName,
    tagline:
      cleanParam(params.get('tagline'), 110) ?? 'ENGINEERED FOR STRENGTH. BUILT FOR DISCIPLINE.',
    city,
    area,
    address: `${area}, ${city}`,
    whatsappNumber,
    displayPhone: prettyPhone(whatsappNumber),
    timings:
      cleanParam(params.get('timings'), 110) ??
      'Mon–Sat: 5:30 AM – 10:30 PM | Sun: 7:00 AM – 1:00 PM',
    marquee,
    stats,
    plans: plans.map((plan) => ({ ...plan, prices: { ...plan.prices }, features: [...plan.features] })),
    programs,
    trainers,
    transformations,
    reviews,
    schedule,
    faqs,
  };
}

export const gymConfig = buildGymConfig();

export function whatsappLink(message: string, number: string = gymConfig.whatsappNumber): string {
  return `https://wa.me/${number.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
}

export function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export function billingMonths(cycle: BillingCycle): number {
  return cycle === 'annual' ? 12 : cycle === 'quarterly' ? 3 : 1;
}
