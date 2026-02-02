import Image from 'next/image'
import styles from '@/styles/hero.module.css'

export default function Hero() {
  const handleOrderNow = () => {
    const element = document.getElementById('products')
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className={styles.hero}>
      <div className={styles.heroContent}>
        <h1>HOW WOULD YOU LIKE TO ORDER TODAY?</h1>
        <p>Delivery & pickup now available</p>
        <button className={styles.ctaBtn} onClick={handleOrderNow}>
          ORDER NOW
        </button>
      </div>
      <div className={styles.heroImage}>
        <Image
          src="/images/kfc banner.jpg"
          alt="Featured offers"
          width={500}
          height={400}
          priority
        />
      </div>
    </section>
  )
}
