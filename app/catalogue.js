import catalogue from './products.json';

export const categories = [
  { name: 'Face Care', slug: 'face-care', coverProduct: 'florucci-blusher-contour-palette' },
  { name: 'Body Care', slug: 'body-care', coverProduct: 'siraj-spa-gel-socks' },
  { name: 'Hair Care', slug: 'hair-care', coverProduct: 'energy-hold-hair-spray' },
  { name: 'Lip Care', slug: 'lip-care', coverProduct: 'florucci-liquid-lipstick' },
  { name: 'Makeup Tools', slug: 'makeup-tools', coverProduct: 'siraj-lavish-elegance-brush-set' },
];

const productById = new Map(catalogue.map(product => [product.id, product]));

export const categoryOrder = categories.map(category => ({
  ...category,
  cover: productById.get(category.coverProduct).photos[0],
}));

// Preserve existing collection links for anyone who bookmarked the preview.
const earlierCollections = [
  { name: 'Body & Hair', slug: 'body-and-hair', includes: ['body-care', 'hair-care'] },
  { name: 'Lips & Gifts', slug: 'lips-and-gifts', includes: ['lip-care', 'makeup-tools'] },
  { name: 'Gifts', slug: 'gifts', includes: ['makeup-tools'] },
  { name: 'Baby Care', slug: 'baby-care', includes: [] },
  { name: 'Bundles', slug: 'bundles', includes: [] },
];

export const productCollections = [
  ...[...categories, ...earlierCollections].map(category => ({ ...category, isCategory: true })),
  { name: 'Featured Pieces', slug: 'featured' },
  { name: 'Best Sellers', slug: 'best-sellers' },
  { name: 'Just Landed', slug: 'just-landed' },
];

export const products = catalogue;

export function productsInCategory(slug) {
  const collection = productCollections.find(item => item.isCategory && item.slug === slug);
  const included = collection?.includes ?? [slug];
  return products.filter(product => included.includes(product.category));
}
