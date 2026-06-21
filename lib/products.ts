export type ArchetypeId =
  | 'vibe-coder'
  | 'prompt-archaeologist'
  | 'kubernetes-goblin'
  | 'ai-founder'
  | 'linkedin-guru'
  | 'crypto-evangelist'
  | 'productivity-monk'

export type ProductType = 'tee' | 'hoodie' | 'sweatshirt' | 'mug' | 'poster' | 'sticker-pack'

export interface Archetype {
  id: ArchetypeId
  name: string
  tagline: string
  lore: string
  palette: [string, string]
  glyph: string
}

export interface Product {
  id: string
  slug: string
  title: string
  archetype: ArchetypeId
  type: ProductType
  slogan: string
  back?: string
  price: number
  description: string
  tags: string[]
  designStyle: string
  sizes: string[]
  colors: string[]
  drop: string
}

export const ARCHETYPES: Archetype[] = [
  {
    id: 'vibe-coder',
    name: 'Vibe Coder',
    tagline: 'Ships half-broken products and calls it innovation.',
    lore: 'Uses AI tools confidently, never reads the diff, and believes confidence is a load balancer. Merges on Friday because the universe is forgiving.',
    palette: ['#7c9cff', '#ff4fd8'],
    glyph: '</>',
  },
  {
    id: 'prompt-archaeologist',
    name: 'Senior Prompt Archaeologist',
    tagline: 'Digs through old prompts like legacy production incidents.',
    lore: 'Treats the prompt log as a fault line. Knows that the bug lives in paragraph 47 and that no one has the original context window anymore.',
    palette: ['#d6a87c', '#7c9cff'],
    glyph: '\u2318',
  },
  {
    id: 'kubernetes-goblin',
    name: 'Kubernetes Goblin',
    tagline: 'Lives in YAML, restarts, and certificate drama.',
    lore: 'Has not seen sunlight since the ingress broke. Speaks fluent pending pod. Believes the cluster has a personality and it is hostile.',
    palette: ['#3fb950', '#7c9cff'],
    glyph: '\u2638',
  },
  {
    id: 'ai-founder',
    name: 'AI Founder',
    tagline: 'Pitch deck, no users, unlimited confidence.',
    lore: 'Pre-revenue, post-reality. Funded by caffeine and hallucinations. Pivoted into a deck. Currently raising a round to pay the prior round.',
    palette: ['#ff4fd8', '#f5c542'],
    glyph: '$',
  },
  {
    id: 'linkedin-guru',
    name: 'LinkedIn Guru',
    tagline: 'Turned burnout into a personal brand.',
    lore: 'Authored a newsletter about vulnerability from a yacht. Automated empathy with a workflow. Grateful to announce a dependency crisis.',
    palette: ['#f5c542', '#7c9cff'],
    glyph: 'in',
  },
  {
    id: 'crypto-evangelist',
    name: 'Crypto Evangelist',
    tagline: 'Down 97%, still early.',
    lore: 'Portfolio is a learning experience. Rugged but resilient. Believes the chart is a feeling and the feeling is up and to the right, eventually.',
    palette: ['#f5c542', '#3fb950'],
    glyph: '\u0e3f',
  },
  {
    id: 'productivity-monk',
    name: 'Productivity Monk',
    tagline: 'Tracks everything except sanity.',
    lore: 'Morning routine has dependencies. A/B tested a personality. Dopamine budget exceeded. Optimized themselves into a bug and shipped it.',
    palette: ['#3fb950', '#ff4fd8'],
    glyph: '\u25c6',
  },
]

export const ARCHETYPE_BY_ID: Record<ArchetypeId, Archetype> = ARCHETYPES.reduce(
  (acc, a) => {
    acc[a.id] = a
    return acc
  },
  {} as Record<ArchetypeId, Archetype>,
)

const SIZES_APPAREL = ['S', 'M', 'L', 'XL', '2XL']
const SIZES_HOODIE = ['S', 'M', 'L', 'XL', '2XL', '3XL']
const COLORS_APPAREL = ['Onyx', 'Bone', 'Slate']
const COLORS_MUG = ['Matte Black']
const COLORS_POSTER = ['Off-White']
const COLORS_STICKER = ['Holographic']

const TEE_BASE = 28
const HOODIE_BASE = 56
const MUG_BASE = 18
const POSTER_BASE = 24
const STICKER_BASE = 9

export const PRODUCTS: Product[] = [
  {
    id: 'vc-001',
    slug: 'works-on-my-prompt-tee',
    title: 'Works on My Prompt — Tee',
    archetype: 'vibe-coder',
    type: 'tee',
    slogan: 'Works on my prompt',
    back: 'Regression tests are a vibe, not a requirement.',
    price: TEE_BASE,
    description:
      'Heavy 100% cotton tee for the engineer whose defense rests entirely on the last time they tried it. Pre-shrunk, ethically sourced from a defunct SaaS.',
    tags: ['vibe-coder', 'ai', 'tee', 'bestseller'],
    designStyle: 'retro-terminal',
    sizes: SIZES_APPAREL,
    colors: COLORS_APPAREL,
    drop: 'Drop 001 — Manifest Mode',
  },
  {
    id: 'vc-002',
    slug: 'manifest-software-hoodie',
    title: 'I Manifest Software — Hoodie',
    archetype: 'vibe-coder',
    type: 'hoodie',
    slogan: 'I do not write code. I manifest software.',
    back: 'git push --force-with-levity',
    price: HOODIE_BASE,
    description:
      'Fleece-lined hoodie for the founder who has not opened an IDE since the seed round. Hood deep enough to avoid eye contact during standup.',
    tags: ['vibe-coder', 'ai', 'hoodie', 'heavyweight'],
    designStyle: 'vaporwave-saas',
    sizes: SIZES_HOODIE,
    colors: COLORS_APPAREL,
    drop: 'Drop 001 — Manifest Mode',
  },
  {
    id: 'vc-003',
    slug: 'ship-first-regret-later-tee',
    title: 'Ship First. Regret Later. — Tee',
    archetype: 'vibe-coder',
    type: 'tee',
    slogan: 'Ship first. Regret later.',
    back: 'TODO: regret',
    price: TEE_BASE,
    description:
      'A manifesto in two sentences. Cotton so honest it ships itself. Pairs with any Friday afternoon and a vague sense of dread.',
    tags: ['vibe-coder', 'ai', 'tee'],
    designStyle: 'bootleg-streetwear',
    sizes: SIZES_APPAREL,
    colors: COLORS_APPAREL,
    drop: 'Drop 001 — Manifest Mode',
  },
  {
    id: 'vc-004',
    slug: 'replaced-qa-with-confidence-mug',
    title: 'I Replaced QA with Confidence — Mug',
    archetype: 'vibe-coder',
    type: 'mug',
    slogan: 'I replaced QA with confidence.',
    back: 'Coverage: 100%. Confidence: 110%. Tests: 0.',
    price: MUG_BASE,
    description:
      '11oz ceramic mug. Holds coffee, denial, and the assumption that the deploy will be fine. Microwave safe. Outage not included.',
    tags: ['vibe-coder', 'ai', 'mug', 'desk'],
    designStyle: 'corporate-dystopia',
    sizes: ['11oz'],
    colors: COLORS_MUG,
    drop: 'Drop 001 — Manifest Mode',
  },
  {
    id: 'pa-001',
    slug: 'senior-prompt-archaeologist-tee',
    title: 'Senior Prompt Archaeologist — Tee',
    archetype: 'prompt-archaeologist',
    type: 'tee',
    slogan: 'Senior Prompt Archaeologist',
    back: 'Excavating context windows since GPT-3.',
    price: TEE_BASE,
    description:
      'For the engineer who treats the prompt log as a dig site. Earth-tone cotton, weathered print, faint smell of deprecated endpoints.',
    tags: ['prompt-archaeologist', 'ai', 'tee'],
    designStyle: 'retro-terminal',
    sizes: SIZES_APPAREL,
    colors: ['Bone', 'Clay', 'Slate'],
    drop: 'Drop 002 — The Stratum',
  },
  {
    id: 'pa-002',
    slug: 'ancient-prompt-modern-outage-tee',
    title: 'Ancient Prompt. Modern Outage. — Tee',
    archetype: 'prompt-archaeologist',
    type: 'tee',
    slogan: 'Ancient prompt. Modern outage.',
    back: 'Carbon-dated to sprint 4.',
    price: TEE_BASE,
    description:
      'A tribute to the prompts that outlive the engineers who wrote them. Soft cotton, harder legacy.',
    tags: ['prompt-archaeologist', 'ai', 'tee'],
    designStyle: 'fake-conference-merch',
    sizes: SIZES_APPAREL,
    colors: COLORS_APPAREL,
    drop: 'Drop 002 — The Stratum',
  },
  {
    id: 'pa-003',
    slug: 'bug-in-paragraph-47-poster',
    title: 'I Found the Bug in Paragraph 47 — Poster',
    archetype: 'prompt-archaeologist',
    type: 'poster',
    slogan: 'I found the bug in paragraph 47.',
    back: 'It was a comma. It is always a comma.',
    price: POSTER_BASE,
    description:
      '18x24 matte poster. Hang it above the chat window where the incident started. Frame not included. Closure also not included.',
    tags: ['prompt-archaeologist', 'ai', 'poster', 'wall-art'],
    designStyle: 'startup-pitch-deck',
    sizes: ['18x24'],
    colors: COLORS_POSTER,
    drop: 'Drop 002 — The Stratum',
  },
  {
    id: 'pa-004',
    slug: 'legacy-prompt-migration-mug',
    title: 'Legacy Prompt Migration Specialist — Mug',
    archetype: 'prompt-archaeologist',
    type: 'mug',
    slogan: 'Legacy prompt migration specialist.',
    back: 'I move old text to new text and charge by the token.',
    price: MUG_BASE,
    description:
      'Ceramic mug for the consultant who bills by the paragraph. Holds 11oz of lukewarm coffee and seven years of context.',
    tags: ['prompt-archaeologist', 'ai', 'mug'],
    designStyle: 'corporate-dystopia',
    sizes: ['11oz'],
    colors: COLORS_MUG,
    drop: 'Drop 002 — The Stratum',
  },
  {
    id: 'kg-001',
    slug: 'yaml-made-me-who-i-am-tee',
    title: 'YAML Made Me Who I Am — Tee',
    archetype: 'kubernetes-goblin',
    type: 'tee',
    slogan: 'YAML made me who I am.',
    back: 'indentation: critical\nsanity: optional',
    price: TEE_BASE,
    description:
      'For the platform engineer raised by tabs and spaces. Sturdy cotton, questionable column alignment, four-space soul.',
    tags: ['kubernetes-goblin', 'platform', 'tee', 'bestseller'],
    designStyle: 'retro-terminal',
    sizes: SIZES_APPAREL,
    colors: COLORS_APPAREL,
    drop: 'Drop 003 — Control Plane',
  },
  {
    id: 'kg-002',
    slug: 'cluster-has-trust-issues-hoodie',
    title: 'My Cluster Has Trust Issues — Hoodie',
    archetype: 'kubernetes-goblin',
    type: 'hoodie',
    slogan: 'My cluster has trust issues.',
    back: 'livenessProbe: distrust\nreadinessProbe: never',
    price: HOODIE_BASE,
    description:
      'Heavyweight hoodie for anyone whose control plane ghosts them on Wednesdays. Pouch holds a pager, three cables, and unprocessed regret.',
    tags: ['kubernetes-goblin', 'platform', 'hoodie'],
    designStyle: 'vaporwave-saas',
    sizes: SIZES_HOODIE,
    colors: COLORS_APPAREL,
    drop: 'Drop 003 — Control Plane',
  },
  {
    id: 'kg-003',
    slug: 'ingress-first-questions-later-tee',
    title: 'Ingress First, Questions Later — Tee',
    archetype: 'kubernetes-goblin',
    type: 'tee',
    slogan: 'Ingress first, questions later.',
    back: 'TLS terminated. So am I.',
    price: TEE_BASE,
    description:
      'A shirt for the engineer who routes traffic before routing thoughts. Soft cotton, hard redirects.',
    tags: ['kubernetes-goblin', 'platform', 'tee'],
    designStyle: 'bootleg-streetwear',
    sizes: SIZES_APPAREL,
    colors: COLORS_APPAREL,
    drop: 'Drop 003 — Control Plane',
  },
  {
    id: 'kg-004',
    slug: 'fluent-pending-pod-sticker-pack',
    title: 'I Speak Fluent Pending Pod — Sticker Pack',
    archetype: 'kubernetes-goblin',
    type: 'sticker-pack',
    slogan: 'I speak fluent pending pod.',
    back: 'CrashLoopBackOff is a dialect.',
    price: STICKER_BASE,
    description:
      'Five holographic vinyl stickers for your laptop, your server rack, or your emotional support ingress controller. Weatherproof like your on-call schedule.',
    tags: ['kubernetes-goblin', 'platform', 'stickers', 'desk'],
    designStyle: 'fake-achievement-badges',
    sizes: ['Pack of 5'],
    colors: COLORS_STICKER,
    drop: 'Drop 003 — Control Plane',
  },
  {
    id: 'af-001',
    slug: 'no-users-incredible-vibes-tee',
    title: 'No Users, Incredible Vibes — Tee',
    archetype: 'ai-founder',
    type: 'tee',
    slogan: 'My startup has no users but incredible vibes.',
    back: 'DAU: 1 (me, optimistic). MAU: also me.',
    price: TEE_BASE,
    description:
      'Uniform of the pre-revenue class. Soft cotton for soft launches. Worn during pitches, pivots, and polite investor ghosting.',
    tags: ['ai-founder', 'startup', 'tee', 'bestseller'],
    designStyle: 'startup-pitch-deck',
    sizes: SIZES_APPAREL,
    colors: COLORS_APPAREL,
    drop: 'Drop 004 — Seed Stage',
  },
  {
    id: 'af-002',
    slug: 'pre-revenue-post-reality-hoodie',
    title: 'Pre-revenue. Post-reality. — Hoodie',
    archetype: 'ai-founder',
    type: 'hoodie',
    slogan: 'Pre-revenue. Post-reality.',
    back: 'Burn rate: vibeful. Runway: spiritual.',
    price: HOODIE_BASE,
    description:
      'Heavyweight hoodie for the founder living twelve quarters in the future. Hood doubles as a vision board.',
    tags: ['ai-founder', 'startup', 'hoodie'],
    designStyle: 'vaporwave-saas',
    sizes: SIZES_HOODIE,
    colors: COLORS_APPAREL,
    drop: 'Drop 004 — Seed Stage',
  },
  {
    id: 'af-003',
    slug: 'caffeine-and-hallucinations-mug',
    title: 'Funded by Caffeine and Hallucinations — Mug',
    archetype: 'ai-founder',
    type: 'mug',
    slogan: 'Funded by caffeine and hallucinations.',
    back: 'Series A: espresso. Series B: a dream.',
    price: MUG_BASE,
    description:
      '11oz ceramic mug. Reads the room so you do not have to. Holds the only two substances keeping the company alive.',
    tags: ['ai-founder', 'startup', 'mug', 'desk'],
    designStyle: 'corporate-dystopia',
    sizes: ['11oz'],
    colors: COLORS_MUG,
    drop: 'Drop 004 — Seed Stage',
  },
  {
    id: 'af-004',
    slug: 'we-pivoted-into-a-deck-tee',
    title: 'We Pivoted into a Deck — Tee',
    archetype: 'ai-founder',
    type: 'tee',
    slogan: 'We pivoted into a deck.',
    back: 'The product is the pitch. The pitch is the product. Ship it.',
    price: TEE_BASE,
    description:
      'Commemorates the moment the product became a slide. Soft cotton, sharper thesis, one fatal bullet point.',
    tags: ['ai-founder', 'startup', 'tee'],
    designStyle: 'startup-pitch-deck',
    sizes: SIZES_APPAREL,
    colors: COLORS_APPAREL,
    drop: 'Drop 004 — Seed Stage',
  },
  {
    id: 'lg-001',
    slug: 'burnout-into-personal-brand-tee',
    title: 'I Turned Burnout into a Personal Brand — Tee',
    archetype: 'linkedin-guru',
    type: 'tee',
    slogan: 'I turned burnout into a personal brand.',
    back: 'Grateful to announce I have not slept since 2019.',
    price: TEE_BASE,
    description:
      'LinkedIn-blue accented tee for the thought leader who monetized the meltdown. Cotton so soft it could be a viral carousel.',
    tags: ['linkedin-guru', 'corporate', 'tee', 'bestseller'],
    designStyle: 'corporate-dystopia',
    sizes: SIZES_APPAREL,
    colors: ['Onyx', 'Bone', 'LinkedIn Navy'],
    drop: 'Drop 005 — The Funnel',
  },
  {
    id: 'lg-002',
    slug: 'meeting-could-have-been-an-api-tee',
    title: 'This Meeting Could Have Been an API — Tee',
    archetype: 'linkedin-guru',
    type: 'tee',
    slogan: 'This meeting could have been an API.',
    back: 'POST /standup { status: 429 }',
    price: TEE_BASE,
    description:
      'A gentle reminder in cotton form. Ideal for any engineer trapped in a synchronous ritual disguised as alignment.',
    tags: ['linkedin-guru', 'corporate', 'tee'],
    designStyle: 'retro-terminal',
    sizes: SIZES_APPAREL,
    colors: COLORS_APPAREL,
    drop: 'Drop 005 — The Funnel',
  },
  {
    id: 'lg-003',
    slug: 'automated-empathy-with-a-workflow-mug',
    title: 'I Automated Empathy with a Workflow — Mug',
    archetype: 'linkedin-guru',
    type: 'mug',
    slogan: 'I automated empathy with a workflow.',
    back: 'Trigger: feelings. Action: send carousel. Outcome: engagement.',
    price: MUG_BASE,
    description:
      '11oz mug for the operator of a personal brand assembly line. Dishwasher safe. Authenticity: hand-wash only.',
    tags: ['linkedin-guru', 'corporate', 'mug'],
    designStyle: 'corporate-dystopia',
    sizes: ['11oz'],
    colors: COLORS_MUG,
    drop: 'Drop 005 — The Funnel',
  },
  {
    id: 'ce-001',
    slug: 'down-97-still-early-tee',
    title: 'Down 97%, Still Early — Tee',
    archetype: 'crypto-evangelist',
    type: 'tee',
    slogan: 'Down 97%, still early.',
    back: 'WAGMI. Eventually. Probably. Maybe.',
    price: TEE_BASE,
    description:
      'A bull-market shirt for a bear-market portfolio. Heavy cotton, heavier bags. Pre-shrunk, unlike your conviction.',
    tags: ['crypto-evangelist', 'crypto', 'tee', 'bestseller'],
    designStyle: 'vaporwave-saas',
    sizes: SIZES_APPAREL,
    colors: COLORS_APPAREL,
    drop: 'Drop 006 — The Bag',
  },
  {
    id: 'ce-002',
    slug: 'decentralized-bad-decisions-hoodie',
    title: 'Decentralized Bad Decisions — Hoodie',
    archetype: 'crypto-evangelist',
    type: 'hoodie',
    slogan: 'Decentralized bad decisions.',
    back: 'Smart contract. Dumb author.',
    price: HOODIE_BASE,
    description:
      'Heavyweight hoodie for the holder who trusted the chain with their judgment. Pouch stores cold wallets and colder realizations.',
    tags: ['crypto-evangelist', 'crypto', 'hoodie'],
    designStyle: 'vaporwave-saas',
    sizes: SIZES_HOODIE,
    colors: COLORS_APPAREL,
    drop: 'Drop 006 — The Bag',
  },
  {
    id: 'ce-003',
    slug: 'rugged-but-resilient-sticker-pack',
    title: 'Rugged but Resilient — Sticker Pack',
    archetype: 'crypto-evangelist',
    type: 'sticker-pack',
    slogan: 'Rugged but resilient.',
    back: 'Not financial advice. Not anything, really.',
    price: STICKER_BASE,
    description:
      'Five holographic stickers for the diamond-handed dreamer. Stick them on a ledger, a laptop, or a closure you do not have.',
    tags: ['crypto-evangelist', 'crypto', 'stickers'],
    designStyle: 'fake-achievement-badges',
    sizes: ['Pack of 5'],
    colors: COLORS_STICKER,
    drop: 'Drop 006 — The Bag',
  },
  {
    id: 'pm-001',
    slug: 'morning-routine-has-dependencies-tee',
    title: 'My Morning Routine Has Dependencies — Tee',
    archetype: 'productivity-monk',
    type: 'tee',
    slogan: 'My morning routine has dependencies.',
    back: 'npm run wake -- --prod --no-caffeine',
    price: TEE_BASE,
    description:
      'For the optimizer whose sunrise is a CI pipeline. Soft cotton, rigid schedule, one missing peer dep.',
    tags: ['productivity-monk', 'productivity', 'tee', 'bestseller'],
    designStyle: 'retro-terminal',
    sizes: SIZES_APPAREL,
    colors: COLORS_APPAREL,
    drop: 'Drop 007 — The Sprint',
  },
  {
    id: 'pm-002',
    slug: 'ab-tested-my-personality-tee',
    title: 'I A/B Tested My Personality — Tee',
    archetype: 'productivity-monk',
    type: 'tee',
    slogan: 'I A/B tested my personality.',
    back: 'Variant B won. Variant A is in maintenance mode.',
    price: TEE_BASE,
    description:
      'A shirt for the self-optimizer running holdout groups on their own identity. Cotton ships at 99th percentile softness.',
    tags: ['productivity-monk', 'productivity', 'tee'],
    designStyle: 'startup-pitch-deck',
    sizes: SIZES_APPAREL,
    colors: COLORS_APPAREL,
    drop: 'Drop 007 — The Sprint',
  },
  {
    id: 'pm-003',
    slug: 'dopamine-budget-exceeded-hoodie',
    title: 'Dopamine Budget Exceeded — Hoodie',
    archetype: 'productivity-monk',
    type: 'hoodie',
    slogan: 'Dopamine budget exceeded.',
    back: 'Q3 OKR: feel something. Status: at risk.',
    price: HOODIE_BASE,
    description:
      'Heavyweight hoodie for the quantified self that ran out of self to quantify. Hood hides the Apple Watch tan line.',
    tags: ['productivity-monk', 'productivity', 'hoodie'],
    designStyle: 'corporate-dystopia',
    sizes: SIZES_HOODIE,
    colors: COLORS_APPAREL,
    drop: 'Drop 007 — The Sprint',
  },
  {
    id: 'pm-004',
    slug: 'optimized-myself-into-a-bug-mug',
    title: 'I Optimized Myself into a Bug — Mug',
    archetype: 'productivity-monk',
    type: 'mug',
    slogan: 'I optimized myself into a bug.',
    back: 'Root cause: me. Fix: also me. Status: open.',
    price: MUG_BASE,
    description:
      '11oz ceramic mug for the lifehacker who became a postmortem. Holds caffeine, trace data, and a small unprocessed regret.',
    tags: ['productivity-monk', 'productivity', 'mug'],
    designStyle: 'corporate-dystopia',
    sizes: ['11oz'],
    colors: COLORS_MUG,
    drop: 'Drop 007 — The Sprint',
  },
]

export const PRODUCT_BY_SLUG: Record<string, Product> = PRODUCTS.reduce(
  (acc, p) => {
    acc[p.slug] = p
    return acc
  },
  {} as Record<string, Product>,
)

export const DROPS: string[] = Array.from(new Set(PRODUCTS.map((p) => p.drop)))

export const PRODUCT_TYPE_LABEL: Record<ProductType, string> = {
  tee: 'Tee',
  hoodie: 'Hoodie',
  sweatshirt: 'Sweatshirt',
  mug: 'Mug',
  poster: 'Poster',
  'sticker-pack': 'Sticker Pack',
}

export function formatPrice(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`
}

export function priceFor(product: Product, size: string): number {
  const upcharge: Record<string, number> = {
    '2XL': 300,
    '3XL': 500,
  }
  return product.price * 100 + (upcharge[size] ?? 0)
}
