export interface ServiceItem {
  id: string;
  index: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  deliverables: string[];
  approach: string[];
  idealFor: string[];
  iconName:
    | 'Share2'
    | 'Camera'
    | 'Film'
    | 'Megaphone'
    | 'Search'
    | 'Target'
    | 'Users'
    | 'TrendingUp'
    | 'Palette';
  published: boolean;
  sortOrder: number;
}

export interface TestimonialRecord {
  id: string;
  clientName: string;
  role: string;
  company: string;
  quote: string;
  published: boolean;
}

export interface SiteContentConfig {
  heroLabel: string;
  heroSupportingText: string;
  brandTagline: string;
  brandMessage: string;
  aboutDescription: string;
  missionText: string;
  visionText: string;
  contactEmail: string;
  contactWhatsappDisplay: string;
  instagramUrl: string;
  calendlyUrl: string;
}

export const AGENCY_CONTACT = {
  brandName: 'BsukMedia',
  tagline: 'BUILDING DIGITAL EXPERIENCES.',
  message: 'WE MAKE BRANDS IMPOSSIBLE TO IGNORE.',
  supportingStatement: 'Creative strategies. Powerful content. Meaningful growth.',
  email: 'bsukbuildofficial@gmail.com',
  whatsappDisplay: '+91 9678515507',
  whatsappNumber: '919678515507',
  whatsappPrefilledMessage:
    'Hello BsukMedia! I am interested in your social media marketing services. I would like to discuss my business requirements.',
  instagramUrl:
    'https://www.instagram.com/bsukmedia.official?gwpx=MTNjcjFoYW9panR0aw==',
  instagramHandle: 'BSUKMEDIA',
  ownerAdminEmail: 'bsukbuildofficial@gmail.com',
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(customMessage || AGENCY_CONTACT.whatsappPrefilledMessage);
  return `https://wa.me/${AGENCY_CONTACT.whatsappNumber}?text=${text}`;
}

export const DEFAULT_SITE_CONTENT: SiteContentConfig = {
  heroLabel: 'Creative Social Media Marketing Agency',
  heroSupportingText:
    'Stop blending in. Start standing out. We help ambitious businesses build stronger digital identities through strategic social media marketing, creative content and powerful brand communication.',
  brandTagline: 'BUILDING DIGITAL EXPERIENCES.',
  brandMessage: 'WE MAKE BRANDS IMPOSSIBLE TO IGNORE.',
  aboutDescription:
    'BsukMedia is a creative social media marketing agency focused on helping businesses build meaningful digital identities. We believe powerful marketing comes from the perfect combination of creativity, strategy and consistency. From social media management and content creation to advertising and influencer marketing, we help brands communicate effectively in the digital world.',
  missionText:
    'To empower businesses with creative and strategic digital marketing solutions that strengthen their online presence.',
  visionText:
    'To become a trusted digital marketing partner for ambitious businesses across India and worldwide.',
  contactEmail: AGENCY_CONTACT.email,
  contactWhatsappDisplay: AGENCY_CONTACT.whatsappDisplay,
  instagramUrl: AGENCY_CONTACT.instagramUrl,
  calendlyUrl: '',
};

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'social-media-management',
    index: '01',
    slug: 'social-media-management',
    title: 'Social Media Management',
    shortDescription:
      'Build a consistent and professional social media presence through strategic content planning, account management and audience engagement.',
    fullDescription:
      'Consistent, purposeful social media presence turns casual visitors into loyal brand followers. We handle end-to-end channel strategy, editorial calendars, posting workflows, active community engagement, and transparent monthly performance reviews so your business communicates with confidence every week.',
    deliverables: [
      'Social media strategy',
      'Content calendar',
      'Account management',
      'Community engagement',
      'Performance reporting',
      'Monthly planning',
    ],
    approach: [
      'Audit existing brand profiles, tone of voice, and audience segments.',
      'Build structured monthly content pillars aligned with business objectives.',
      'Publish cohesive visuals, captions, and calls-to-action on schedule.',
      'Monitor comments, messages, and insights to refine upcoming cycles.',
    ],
    idealFor: ['Small businesses', 'Hospitality brands', 'Retail companies', 'Established enterprises'],
    iconName: 'Share2',
    published: true,
    sortOrder: 1,
  },
  {
    id: 'instagram-marketing',
    index: '02',
    slug: 'instagram-marketing',
    title: 'Instagram Marketing',
    shortDescription:
      'Strengthen your Instagram presence with creative marketing strategies designed to improve brand visibility, audience engagement and discoverability.',
    fullDescription:
      'Instagram serves as the visual storefront for modern brands. We design tailored Instagram frameworks spanning profile optimization, grid direction, Story sequences, Reels pacing, and hashtag discovery so every visit reflects the quality of your business.',
    deliverables: [
      'Instagram strategy',
      'Profile optimisation',
      'Content planning',
      'Audience engagement',
      'Instagram analytics',
      'Growth recommendations',
    ],
    approach: [
      'Refine bio, highlights, visual grid structure, and contact pathways.',
      'Plan a balanced mix of Reels, carousels, static stories, and interactive prompts.',
      'Encourage authentic community interactions and consistent brand recall.',
      'Review reach, saves, shares, and profile actions each month.',
    ],
    idealFor: ['Fashion & lifestyle', 'Restaurants & cafes', 'Personal brands', 'Local businesses'],
    iconName: 'Camera',
    published: true,
    sortOrder: 2,
  },
  {
    id: 'reels-content-creation',
    index: '03',
    slug: 'reels-content-creation',
    title: 'Reels & Content Creation',
    shortDescription:
      'Transform your ideas into engaging reels and creative content that communicate your brand message effectively.',
    fullDescription:
      'Short-form video and editorial graphics capture attention where audiences spend their time. From concept scripting and visual storyboarding to sharp pacing, motion typography, and social-ready design assets, we create content built to communicate clearly.',
    deliverables: [
      'Reels concepts',
      'Short-form videos',
      'Video editing',
      'Graphic creatives',
      'Content calendars',
      'Creative direction',
    ],
    approach: [
      'Develop scroll-stopping hooks and brand-aligned storytelling scripts.',
      'Shape visual art direction tailored to each platform format.',
      'Edit crisp short-form videos with clean typography and rhythmic transitions.',
      'Deliver cohesive carousel graphics and promotional creative packs.',
    ],
    idealFor: ['Creators & founders', 'Retail & e-commerce', 'Wellness studios', 'Automotive brands'],
    iconName: 'Film',
    published: true,
    sortOrder: 3,
  },
  {
    id: 'meta-ads-management',
    index: '04',
    slug: 'meta-ads-management',
    title: 'Meta Ads Management',
    shortDescription:
      'Reach relevant audiences through strategic Facebook and Instagram advertising campaigns designed around your marketing objectives.',
    fullDescription:
      'Effective paid social blends precise audience structure with compelling creative testing. We plan, launch, monitor, and optimize Facebook and Instagram campaigns focused on awareness, enquiry generation, or product visibility without wasted spend.',
    deliverables: [
      'Campaign planning',
      'Audience research',
      'Ad creative strategy',
      'Campaign setup',
      'Performance monitoring',
      'Campaign optimisation',
    ],
    approach: [
      'Align campaign objectives with your sales funnel and target geography.',
      'Research audience segments, placements, and messaging angles.',
      'Coordinate creative formats tailored to Feed, Stories, and Reels.',
      'Track spend efficiency, creative fatigue, and optimization opportunities.',
    ],
    idealFor: ['E-commerce stores', 'Real estate developers', 'Healthcare clinics', 'Service providers'],
    iconName: 'Megaphone',
    published: true,
    sortOrder: 4,
  },
  {
    id: 'seo-services',
    index: '05',
    slug: 'seo-services',
    title: 'SEO Services',
    shortDescription:
      'Improve your brand’s organic search visibility through strategic search engine optimisation and content optimisation.',
    fullDescription:
      'Long-term brand discovery goes beyond social feeds. Our structured SEO service strengthens your organic search presence through keyword strategy, on-page structure, technical hygiene, local search alignment, and ongoing visibility analysis.',
    deliverables: [
      'Keyword research',
      'On-page SEO',
      'Technical SEO',
      'Content optimisation',
      'Local SEO',
      'Performance analysis',
    ],
    approach: [
      'Map high-intent search queries relevant to your products and markets.',
      'Optimize page metadata, heading hierarchy, internal links, and copy.',
      'Audit crawlability, indexing readiness, and local directory consistency.',
      'Provide clear progress summaries highlighting organic opportunities.',
    ],
    idealFor: ['Clinics & wellness', 'Real estate firms', 'Education institutes', 'B2B companies'],
    iconName: 'Search',
    published: true,
    sortOrder: 5,
  },
  {
    id: 'google-ads-management',
    index: '06',
    slug: 'google-ads-management',
    title: 'Google Ads Management',
    shortDescription:
      'Reach people actively searching for your products and services through strategically managed Google advertising campaigns.',
    fullDescription:
      'Capture existing demand the moment prospective customers search. We build disciplined Google Search campaigns with focused keyword targeting, persuasive ad copywriting, conversion tracking alignment, and continuous bid and query optimization.',
    deliverables: [
      'Google Ads strategy',
      'Search campaigns',
      'Keyword targeting',
      'Ad copywriting',
      'Conversion tracking',
      'Campaign optimisation',
    ],
    approach: [
      'Structure campaigns around commercial intent and regional priorities.',
      'Build negative keyword lists to reduce irrelevant search traffic.',
      'Craft concise, relevant ad copy paired with clear conversion pathways.',
      'Review search terms and campaign performance regularly.',
    ],
    idealFor: ['High-intent services', 'Hospitality bookings', 'Real estate launches', 'Professional firms'],
    iconName: 'Target',
    published: true,
    sortOrder: 6,
  },
  {
    id: 'influencer-marketing',
    index: '07',
    slug: 'influencer-marketing',
    title: 'Influencer Marketing',
    shortDescription:
      'Build meaningful brand collaborations by connecting with relevant creators and influencers.',
    fullDescription:
      'Creator collaborations earn genuine attention when brand fit comes first. We discover relevant voices, evaluate audience alignment, structure creative briefs, coordinate deliverables, and review campaign outcomes.',
    deliverables: [
      'Influencer discovery',
      'Creator research',
      'Collaboration planning',
      'Campaign coordination',
      'Content collaboration',
      'Performance evaluation',
    ],
    approach: [
      'Shortlist creators based on niche relevance, authenticity, and visual quality.',
      'Design collaboration concepts that fit naturally into creator storytelling.',
      'Manage timelines, creative direction, and usage coordination.',
      'Evaluate audience response and qualitative brand impact.',
    ],
    idealFor: ['Lifestyle & apparel', 'Dining & travel', 'Consumer products', 'Regional launches'],
    iconName: 'Users',
    published: true,
    sortOrder: 7,
  },
  {
    id: 'business-growth-strategy',
    index: '08',
    slug: 'business-growth-strategy',
    title: 'Business Growth Strategy',
    shortDescription:
      'Develop a structured digital marketing roadmap aligned with your business goals, market position and target audience.',
    fullDescription:
      'Creative work performs best with a clear strategic direction behind it. We examine your market landscape, competitive positioning, and customer journey to deliver a practical digital marketing roadmap built around sustainable growth.',
    deliverables: [
      'Business analysis',
      'Competitor research',
      'Brand positioning',
      'Marketing strategy',
      'Audience research',
      'Growth planning',
    ],
    approach: [
      'Conduct structured discovery workshops covering goals and market position.',
      'Benchmark competitive messaging, channels, and content rhythms.',
      'Define sharp brand positioning and priority marketing channels.',
      'Deliver an actionable quarterly execution plan.',
    ],
    idealFor: ['Startups', 'Scaling SMEs', 'New market launches', 'Leadership teams'],
    iconName: 'TrendingUp',
    published: true,
    sortOrder: 8,
  },
  {
    id: 'branding-graphic-design',
    index: '09',
    slug: 'branding-graphic-design',
    title: 'Branding & Graphic Design',
    shortDescription:
      'Create a recognisable and consistent visual identity that helps your business communicate professionally.',
    fullDescription:
      'Your visual identity shapes first impressions before a single word is read. We craft logos, cohesive brand systems, social media templates, promotional collateral, and practical brand guidelines that keep every touchpoint unified.',
    deliverables: [
      'Logo design',
      'Brand identity',
      'Social media creatives',
      'Promotional graphics',
      'Brand guidelines',
      'Marketing materials',
    ],
    approach: [
      'Explore brand personality, positioning, and visual distinction.',
      'Develop primary marks, typography systems, and color direction.',
      'Translate the identity into social templates and promotional assets.',
      'Document clear guidelines for consistent internal and external use.',
    ],
    idealFor: ['New ventures', 'Rebranding companies', 'Retail packaging', 'Personal brands'],
    iconName: 'Palette',
    published: true,
    sortOrder: 9,
  },
];

export const SERVICE_TITLES = SERVICES_LIST.map((s) => s.title);

export const WHY_CHOOSE_ITEMS = [
  {
    index: '01',
    title: 'Strategy-First Approach',
    description: 'Every campaign starts with understanding your business objectives, audience, and market context.',
  },
  {
    index: '02',
    title: 'Creative Execution',
    description: 'We transform strategic concepts into sharp visual storytelling and compelling brand experiences.',
  },
  {
    index: '03',
    title: 'Customised Solutions',
    description: 'Every business receives a tailored roadmap aligned with its stage, industry, and priorities.',
  },
  {
    index: '04',
    title: 'Consistent Communication',
    description: 'Structured collaboration, dependable scheduling, and transparent updates throughout every engagement.',
  },
  {
    index: '05',
    title: 'Multiple Marketing Capabilities',
    description: 'An integrated team spanning social media management, short-form content, paid advertising, SEO, and design.',
  },
  {
    index: '06',
    title: 'Business-Focused Thinking',
    description: 'Marketing activities planned deliberately to support real visibility, reputation, and commercial opportunities.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discover',
    description: 'Understand your business model, target audience, brand voice, goals, and current digital challenges.',
    output: 'Discovery Brief & Audit Notes',
  },
  {
    step: '02',
    title: 'Strategise',
    description: 'Develop a customised social media and digital marketing strategy aligned with your objectives.',
    output: 'Channel Strategy & Content Pillars',
  },
  {
    step: '03',
    title: 'Create',
    description: 'Produce cohesive creative content, reels concepts, visual identities, and campaign materials.',
    output: 'Content Calendar & Creative Pack',
  },
  {
    step: '04',
    title: 'Execute',
    description: 'Implement the agreed publishing schedules, community workflows, and advertising campaigns.',
    output: 'Live Campaign Management',
  },
  {
    step: '05',
    title: 'Optimise',
    description: 'Monitor audience response, creative performance, and insights to identify improvements.',
    output: 'Insight Review & Adjustments',
  },
  {
    step: '06',
    title: 'Grow',
    description: 'Refine the roadmap continuously based on real learnings and evolving business priorities.',
    output: 'Ongoing Growth Roadmap',
  },
];

export const INDUSTRIES_LIST = [
  { name: 'Restaurants & Hospitality', focus: 'Menu storytelling, dining reels, and local discovery campaigns.', iconName: 'Utensils' as const },
  { name: 'Healthcare & Wellness', focus: 'Trust-led educational content, brand positioning, and search visibility.', iconName: 'HeartPulse' as const },
  { name: 'Real Estate', focus: 'Property showcase visuals, targeted Meta campaigns, and brand authority.', iconName: 'Building2' as const },
  { name: 'Fashion & Lifestyle', focus: 'Editorial feeds, creator partnerships, and high-impact seasonal drops.', iconName: 'Sparkles' as const },
  { name: 'Retail & E-commerce', focus: 'Product reels, paid social funnels, and cohesive visual identity.', iconName: 'ShoppingBag' as const },
  { name: 'Education', focus: 'Institutional trust content, admissions campaigns, and local SEO.', iconName: 'GraduationCap' as const },
  { name: 'Automotive', focus: 'Dynamic video storytelling, showroom spotlights, and enquiry ads.', iconName: 'Car' as const },
  { name: 'Travel & Tourism', focus: 'Destination narratives, creator collaborations, and visual feeds.', iconName: 'Plane' as const },
  { name: 'Fitness & Sports', focus: 'Community-driven content, trainer spotlights, and campaign launches.', iconName: 'Dumbbell' as const },
  { name: 'Professional Services', focus: 'Thought-leadership communication, sharp identity, and search presence.', iconName: 'Briefcase' as const },
  { name: 'Startups & Technology', focus: 'Clear positioning, launch campaigns, and scalable brand guidelines.', iconName: 'Rocket' as const },
  { name: 'Personal Brands', focus: 'Founder storytelling, consistent short-form video, and profile growth.', iconName: 'UserCheck' as const },
];

export const PRICING_PLANS = [
  {
    id: 'Starter',
    name: 'Starter',
    subtitle: 'For businesses beginning their social media journey.',
    description:
      'Establish a disciplined, professional social media foundation with structured planning, consistent visuals, and clear monthly direction.',
    deliverables: [
      'Initial brand & profile audit',
      'Monthly content calendar',
      'Core social media creative designs',
      'Caption writing & scheduling support',
      'Monthly performance summary',
    ],
    featured: false,
  },
  {
    id: 'Growth',
    name: 'Growth',
    subtitle: 'For businesses looking for consistent digital marketing support.',
    description:
      'Expand brand reach and audience engagement with active channel management, short-form Reels direction, and strategic campaign execution.',
    deliverables: [
      'Dedicated social media management',
      'Instagram marketing & growth planning',
      'Reels concepts & short-form video editing',
      'Meta Ads or Google Ads campaign support',
      'Community engagement & monthly reviews',
    ],
    featured: true,
  },
  {
    id: 'Custom',
    name: 'Custom',
    subtitle: 'For brands needing a tailored marketing strategy.',
    description:
      'A bespoke, multi-channel partnership combining strategy, creative production, paid media, SEO, influencer collaborations, and visual identity.',
    deliverables: [
      'Tailored business growth roadmap',
      'Full creative & Reels production workflow',
      'Integrated Meta & Google Ads management',
      'SEO services & influencer collaborations',
      'Complete branding & graphic design suite',
    ],
    featured: false,
  },
];

export const FAQ_ITEMS = [
  {
    question: 'What is BsukMedia?',
    answer:
      'BsukMedia is a creative social media marketing agency helping ambitious businesses strengthen their digital presence through strategic marketing, engaging content creation, advertising, SEO, and visual branding.',
  },
  {
    question: 'What social media marketing services do you provide?',
    answer:
      'We offer nine core services: Social Media Management, Instagram Marketing, Reels & Content Creation, Meta Ads Management, SEO Services, Google Ads Management, Influencer Marketing, Business Growth Strategy, and Branding & Graphic Design.',
  },
  {
    question: 'Which industries do you work with?',
    answer:
      'We work across Restaurants & Hospitality, Healthcare & Wellness, Real Estate, Fashion & Lifestyle, Retail & E-commerce, Education, Automotive, Travel & Tourism, Fitness & Sports, Professional Services, Startups & Technology, and Personal Brands.',
  },
  {
    question: 'Do you manage Instagram accounts?',
    answer:
      'Yes. We provide complete Instagram Marketing and Social Media Management including profile optimization, content planning, visual direction, caption writing, engagement workflows, and monthly analytics reviews.',
  },
  {
    question: 'Do you create reels and promotional content?',
    answer:
      'Yes. Our Reels & Content Creation service covers creative concepts, scripting, short-form video editing, graphic creatives, content calendars, and cohesive art direction.',
  },
  {
    question: 'Do you manage Facebook and Instagram ads?',
    answer:
      'Yes. Our Meta Ads Management service handles campaign planning, audience research, ad creative strategy, campaign setup, monitoring, and ongoing optimization aligned with your business goals.',
  },
  {
    question: 'Do you provide customised packages?',
    answer:
      'Yes. Every engagement is tailored around your objectives, channels, and market requirements. Share your brief through our enquiry form or WhatsApp to receive a custom quote.',
  },
  {
    question: 'Can I hire you for a single service?',
    answer:
      'Yes. You can partner with us for a single focused service—such as Reels & Content Creation, Meta Ads, SEO, or Branding—or combine multiple capabilities into an integrated monthly plan.',
  },
  {
    question: 'Do you work with international businesses?',
    answer:
      'Yes. BsukMedia partners with ambitious businesses across India and international markets, with remote-friendly workflows and transparent communication across time zones.',
  },
  {
    question: 'How can I start working with BsukMedia?',
    answer:
      'You can reach out via our Contact form, submit a Meeting Request, or message us directly on WhatsApp (+91 9678515507). We begin every partnership with a discovery conversation to understand your goals.',
  },
];
