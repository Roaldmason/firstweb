import Link from 'next/link'
import Image from 'next/image'
import styles from '@/styles/header.module.css'

interface HeaderProps {
  cartCount: number
  onCartClick: () => void
}

export default function Header({ cartCount, onCartClick }: HeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.headerContainer}>
        <div className={styles.logo}>
          <Image
            src="/images/download (3).png"
            alt="KFC Logo"
            width={80}
            height={80}
            priority
          />
        </div>

        <nav className={styles.navbar}>
          <ul className={styles.navMenu}>
            <li>
              <Link href="/" className={styles.active}>
                Home
              </Link>
            </li>
            <li>
              <a href="#products">Menu</a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </nav>

        <div className={styles.headerActions}>
          <div className={styles.cartIcon} onClick={onCartClick}>
            <Image
              src="/images/cart-arrow-down-solid-full.svg"
              alt="Cart"
              width={30}
              height={30}
            />
            <span className={styles.cartCount}>{cartCount}</span>
          </div>

          <Link href="/login" className={styles.loginBtn}>
            <Image
              src="/images/user-solid-full.svg"
              alt="Login"
              width={25}
              height={25}
            />
            <span>Login</span>
          </Link>
        </div>
      </div>
    </header>
  )
}
