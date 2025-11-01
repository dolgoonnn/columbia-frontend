import { Product } from '@/lib/woocommerce/types'
import AddCartIcon from '@/assets/icons/add-cart.svg';
import Image from 'next/image';

interface Props {
  product: Product
  onAddToCart: () => void
}

export default function ProductCard({ product, onAddToCart }: Props) {
  return (
    <div className="product-item">
      <div className="image-box">
        {product.images[0] && (
          <Image
            src={product.images[0].src}
            alt={product.name}
            className="w-full h-64 object-cover"
            width={500}
            height={500}
            quality={90}
          />
        )}
      </div>
      <div className="product-detail">
        <div className="category" dangerouslySetInnerHTML={{ __html: product?.short_description }}></div>
        <h5 className="title">{product.name}</h5>
        <div className="price-section">
          <div className="price-box">
            <p className="sale">
              {product.sale_price ? `${parseInt(product.sale_price).toLocaleString()}₮` : ''}
            </p>
            <p className={`price ${product.sale_price ? 'red' : ''}`}>
              {product.sale_price ? `${parseInt(product.regular_price).toLocaleString()}₮` : `${parseInt(product.price).toLocaleString()}₮`}
            </p>
          </div>
          <button
            onClick={onAddToCart}
            disabled={product.stock_status !== 'instock'}
            className="add-cart-btn"
          >
            <AddCartIcon/>
          </button>
        </div>
      </div>
    </div>
  )
}