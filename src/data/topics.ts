// TOPICS: each one gets its own page at /topics/<slug>/.
// To tag an article, add the slug to its "topics" list, e.g.  topics: [cbdc, bitcoin]
export const topics = [
  { slug: 'bitcoin', icon: '₿', name: 'Bitcoin & Crypto', title: 'Bitcoin and Crypto News Explained', blurb: 'Understand the technology, the debates, and the changing digital economy.' },
  { slug: 'self-custody', icon: '◇', name: 'Self-Custody & DeFi', title: 'Self-Custody and DeFi: How to Be Your Own Bank', blurb: 'Hold your own keys, use decentralized finance, and keep your money out of reach of third parties.' },
  { slug: 'cbdc', icon: '⌘', name: 'CBDCs & Financial Freedom', title: 'CBDCs and the Fight for Financial Freedom', blurb: 'Central bank digital currencies, programmable money and what they mean for your freedom to spend.' },
  { slug: 'digital-id', icon: '△', name: 'Surveillance & Digital ID', title: 'Digital ID and the Surveillance State', blurb: 'How data collection, tracking and digital identity affect your privacy and your freedom.' },
  { slug: 'cover-ups', icon: '◉', name: 'Cover-Ups & Whistleblowers', title: 'Government Cover-Ups and Whistleblowers', blurb: 'Leaked documents, declassified files and testimony that powerful institutions would rather keep quiet.' },
  { slug: 'power', icon: '✦', name: 'Power & Institutions', title: 'Big Tech, Big Finance and Who Really Holds Power', blurb: 'The WEF, central banks, big tech and big pharma, and who the systems that shape daily life really answer to.' },
] as const;
export type TopicSlug = (typeof topics)[number]['slug'];
export const topicSlugs = topics.map((t) => t.slug) as [TopicSlug, ...TopicSlug[]];
export const getTopic = (slug: string) => topics.find((t) => t.slug === slug);
// The picture used for an article: its own image, else its YouTube thumbnail, else none.
export const articleImage = (data: { image?: string; video?: string }) =>
  data.image || (data.video ? `https://i.ytimg.com/vi/${data.video}/hqdefault.jpg` : undefined);
