'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Products from '@/components/Products'
import Cart from '@/components/Cart'
import Footer from '@/components/Footer'
import styles from '@/styles/home.module.css'

export default function Home() {
  const [cartOpen, setCartOpen] = useState(false)
  const [cart, setCart] = useState<any[]>([])

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('kfc-cart')
    if (savedCart) {
      setCart(JSON.parse(savedCart))
    }
  }, [])

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('kfc-cart', JSON.stringify(cart))
  }, [cart])

  const addToCart = (product: string, price: number) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.product === product)
      if (existingItem) {
        return prevCart.map((item) =>
          item.product === product
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [
        ...prevCart,
        {
          id: Date.now(),
          product,
          price,
          quantity: 1,
        },
      ]
    })
    setCartOpen(true)
  }

  const removeFromCart = (itemId: number) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== itemId))
  }

  return (
    <main className={styles.main}>
      <Header cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)} onCartClick={() => setCartOpen(true)} />
      <Hero />
      <Products onAddToCart={addToCart} />
      <Cart
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onRemove={removeFromCart}
      />
      <Footer />
    </main>
  )
}
