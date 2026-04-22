import { Product } from '../../types/product';
import ProductCard from './ProductCard';

interface ProductRailProps {
  products: Product[];
}

const ProductRail = ({ products }: ProductRailProps) => {
  return (
    <div className="-mx-4 overflow-x-auto px-4 pb-3">
      <div className="flex min-w-max gap-4">
        {products.map((product) => (
          <div className="w-[280px]" key={product.id}>
            <ProductCard compact product={product} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductRail;
