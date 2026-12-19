import { notFound } from 'next/navigation';
import { categories, products } from '../../catalogue';
import AddToCart from '../../AddToCart';
import HighlightLastWord from '../../HighlightLastWord';

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map(({ id }) => ({ id }));
}

async function findProduct(params) {
  const { id } = await params;
  const product = products.find(item => item.id === id);
  if (!product) notFound();
  return product;
}

export async function generateMetadata({ params }) {
  const product = await findProduct(params);
  return { title: `${product.name} | Siraj Makeup` };
}

export default async function ProductPage({ params }) {
  const product = await findProduct(params);
  const category = categories.find(item => item.slug === product.category);
  const categoryUrl = `/collections/${category.slug}/`;

  return (
    <main className="listing-page" id="main">
      <div className="shell product-page">
        <div className="product-page-copy">
          <a className="product-category" href={categoryUrl}>{category.name}</a>
          <h1><HighlightLastWord text={product.name} /></h1>
          <p>Preview item · Price to be confirmed</p>
          <div className="actions">
            <AddToCart productId={product.id} />
            <a className="button button-outline" href={categoryUrl}>View All {category.name} Products</a>
          </div>
        </div>
        <div className="product-page-photos">
          <div className="gallery-photo">
            <img src={product.photos[0]} alt={product.name} fetchPriority="high" />
          </div>
          {product.photos.slice(1).map((detail, index) => (
            <div className="gallery-photo" key={detail}>
              <img src={detail} alt={`${product.name}, photo ${index + 2}`} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
