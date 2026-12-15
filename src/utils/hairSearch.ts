import {
  getTierById,
  PRODUCT_OPTIONS,
  PRODUCTS,
  ProductItem,
} from '../data/catalog';

export const POPULAR_SEARCH_TAGS = [
  'Bone Straight',
  'Skull Cap',
  'Blunt Bob',
  'Blunt Cut',
  'Pixie Curls',
  'Fringe Bob',
  'Blonde',
  'Ponytail',
  'Frontal',
  '100% Human Hair',
] as const;

export const ALL_SUGGESTION_TAGS: string[] = [
  'Straight',
  'Bone Straight',
  'Chinese Bone Straight',
  'Skull Cap',
  'Blunt Bob',
  'Blunt Cut',
  'Pixie Curls',
  'Fringe Bob',
  'Bouncing Curls',
  'Blonde',
  'Luxury Sleek Ponytail',
  '100% Human Hair Frontal',
  '100% Human Hair',
  'Human Hair Low Grade',
  'Hair Blend',
  'Wig',
  'Bundle',
  'Jet Black',
  'Chestnut Brown',
  'Chocolate Brown',
  'Burgundy Wine',
  'Plum Wine',
  'Golden Blonde',
  'Honey Blonde',
  'Espresso Caramel',
];

const TERM_SYNONYMS: Record<string, string[]> = {
  curly: ['curl', 'curls', 'bouncing', 'spiral'],
  curls: ['curl', 'curly', 'bouncing', 'spiral'],
  curl: ['curls', 'curly', 'bouncing'],
  wavy: ['wave', 'waves', 'bouncing'],
  waves: ['wave', 'wavy', 'bouncing'],
  wave: ['waves', 'wavy', 'bouncing'],
  bouncy: ['bouncing', 'bounce'],
  sculp: ['skull'],
  skullcap: ['skull cap'],
  bonestraight: ['bone straight'],
  bluntbob: ['blunt bob'],
  bluntcut: ['blunt cut'],
  fringebob: ['fringe bob'],
  pixiecurls: ['pixie curls'],
  humanhair: ['human hair'],
  bangs: ['fringe'],
  bang: ['fringe'],
  pony: ['ponytail'],
  red: ['wine', 'burgundy', 'plum'],
  gold: ['golden', 'blonde', 'honey'],
  blond: ['blonde'],
};

export const normalizeSearchTerm = (term: string): string => {
  const cleaned = term.trim().toLowerCase();
  if (cleaned.length > 3 && cleaned.endsWith('s') && !cleaned.endsWith('ss')) {
    return cleaned.slice(0, -1);
  }
  return cleaned;
};

export const buildProductSearchCorpus = (product: ProductItem) => {
  const tierInfo = getTierById(product.featuredTier);
  const lengthTags = `${PRODUCT_OPTIONS.lengths.join(' ')} inch inches`;
  const priceTags = `${tierInfo.basePriceAt10} ${tierInfo.priceAt20}`;
  const rawText = [
    product.title,
    product.subtitle,
    product.styleName,
    product.imageAlt,
    ...(product.searchTags || []),
    tierInfo.label,
    tierInfo.shortLabel,
    product.supportedTypes.join(' '),
    lengthTags,
    priceTags,
  ]
    .join(' ')
    .toLowerCase();

  return {
    rawText,
    compactText: rawText.replace(/[\s\-_]+/g, ''),
  };
};

export const matchesQueryTerms = (
  product: ProductItem,
  terms: string[]
): boolean => {
  if (terms.length === 0) return true;
  const { rawText, compactText } = buildProductSearchCorpus(product);

  return terms.every((term) => {
    const normalized = normalizeSearchTerm(term);
    const compactTerm = term.replace(/[\s\-_]+/g, '');
    const candidates = [
      term,
      normalized,
      ...(TERM_SYNONYMS[term] || []),
      ...(TERM_SYNONYMS[normalized] || []),
    ];

    return (
      candidates.some((c) => rawText.includes(c)) ||
      (compactTerm.length > 0 && compactText.includes(compactTerm))
    );
  });
};

function scoreTextMatch(text: string, query: string): number {
  const lower = text.toLowerCase();
  const q = query.toLowerCase().trim();
  if (!q) return 0;
  if (lower === q) return 100;
  if (lower.startsWith(q)) return 80;
  if (lower.split(/\s+/).some((word) => word.startsWith(q))) return 60;
  if (lower.includes(q)) return 40;
  const compactLower = lower.replace(/[\s\-_]+/g, '');
  const compactQ = q.replace(/[\s\-_]+/g, '');
  if (compactQ && compactLower.includes(compactQ)) return 30;
  return 0;
}

export interface SearchSuggestionsResult {
  suggestedTags: string[];
  suggestedProducts: ProductItem[];
}

export function getSearchSuggestions(query: string): SearchSuggestionsResult {
  const trimmed = query.trim();
  if (!trimmed) {
    return {
      suggestedTags: [...POPULAR_SEARCH_TAGS].slice(0, 6),
      suggestedProducts: [],
    };
  }

  const terms = trimmed.toLowerCase().split(/\s+/).filter(Boolean);

  // Suggest tags that match all typed words or prefix/synonym
  const rankedTags = ALL_SUGGESTION_TAGS.map((tag) => {
    const lowerTag = tag.toLowerCase();
    const compactTag = lowerTag.replace(/[\s\-_]+/g, '');
    const allTermsMatch = terms.every((term) => {
      const normalized = normalizeSearchTerm(term);
      const compactTerm = term.replace(/[\s\-_]+/g, '');
      const synList = [
        term,
        normalized,
        ...(TERM_SYNONYMS[term] || []),
        ...(TERM_SYNONYMS[normalized] || []),
      ];
      return (
        synList.some((s) => lowerTag.includes(s)) ||
        (compactTerm.length > 0 && compactTag.includes(compactTerm))
      );
    });

    if (!allTermsMatch) return { tag, score: 0 };
    const score = scoreTextMatch(tag, trimmed) || 20;
    return { tag, score };
  })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.tag.length - b.tag.length)
    .slice(0, 6)
    .map((entry) => entry.tag);

  // Suggest products matching the typed partial query, ranked by title & styleName relevance
  const rankedProducts = PRODUCTS.filter((p) => matchesQueryTerms(p, terms))
    .map((product) => {
      const titleScore = scoreTextMatch(product.title, trimmed) * 2;
      const styleScore = scoreTextMatch(product.styleName, trimmed) * 1.5;
      const subScore = scoreTextMatch(product.subtitle, trimmed);
      return {
        product,
        score: titleScore + styleScore + subScore + 10,
      };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map((entry) => entry.product);

  return {
    suggestedTags: rankedTags,
    suggestedProducts: rankedProducts,
  };
}
