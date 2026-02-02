import Image from 'next/image'
import styles from '@/styles/products.module.css'

interface ProductsProps {
  onAddToCart: (product: string, price: number) => void
}

const products = [
  {
    id: 1,
    name: 'Honey Dunked Wings',
    description: '6 pieces of dunked Wings',
    price: 200,
    image: '/images/kfc1.jpg',
  },
  {
    id: 2,
    name: 'Spicy Wings',
    description: '6 pieces of spicy Wings',
    price: 220,
    image: '/images/kfc2.jpg',
  },
  {
    id: 3,
    name: 'Combo Meal',
    description: 'Wings with fries & drink',
    price: 250,
    image: '/images/kf3.jpg',
  },
  {
    id: 4,
    name: 'Crispy Wings',
    description: '8 pieces of crispy Wings',
    price: 280,
    image: '/images/kfc1.jpg',
  },
  {
    id: 5,
    name: 'Family Pack',
    description: '12 pieces Wings for family',
    price: 450,
    image: '/images/kfc2.jpg',
  },
  {
    id: 6,
    name: 'Zinger Burger',
    description: 'Crispy chicken burger',
    price: 150,
    image: '/images/kf3.jpg',
  },
  {
    id: 7,
    name: 'Bucket Deal',
    description: '16 pieces mixed Wings',
    price: 520,
    image: '/images/kfc1.jpg',
  },
  {
    id: 8,
    name: 'Hot & Spicy',
    description: '6 pieces hot spicy Wings',
    price: 240,
    image: '/images/kfc2.jpg',
  },
  {
    id: 9,
    name: 'Sides Special',
    description: 'Fries, coleslaw, & biscuit',
    price: 120,
    image: '/images/kf3.jpg',
  },
]

export default function Products({ onAddToCart }: ProductsProps) {
  return (
    <section className={styles.products} id="products">
      <div className={styles.productsHeader}>
        <h2>DELIVERY DEALS</h2>
      </div>

      <div className={styles.productsGrid}>
        {products.map((product) => (
          <div key={product.id} className={styles.productCard}>
            <div className={styles.productImage}>
              <Image
                src={product.image}
                alt={product.name}
                width={300}
                height={250}
              />
            </div>
            <div className={styles.productInfo}>
              <h3>{product.name}</h3>
              <p className={styles.description}>{product.description}</p>
              <p className={styles.price}>GH₵{product.price.toFixed(2)}</p>
              <button
                className={styles.addToCart}
                onClick={() => onAddToCart(product.name, product.price)}
              >
                <Image
                  src="/images/cart-arrow-down-solid-full.svg"
                  alt="Add to cart"
                  width={18}
                  height={18}
                />
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
