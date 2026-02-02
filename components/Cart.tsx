import Image from 'next/image'
import styles from '@/styles/cart.module.css'

interface CartItem {
  id: number
  product: string
  price: number
  quantity: number
}

interface CartProps {
  isOpen: boolean
  onClose: () => void
  items: CartItem[]
  onRemove: (itemId: number) => void
}

export default function Cart({ isOpen, onClose, items, onRemove }: CartProps) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const handleCheckout = () => {
    if (items.length === 0) {
      alert('Your cart is empty!')
      return
    }
    alert(
      `Proceeding to checkout...\nTotal: GH₵${total.toFixed(2)}`
    )
  }

  return (
    <>
      <div
        className={`${styles.cartOverlay} ${isOpen ? styles.show : ''}`}
        onClick={onClose}
      />
      <div className={`${styles.cartSidebar} ${isOpen ? styles.open : ''}`}>
        <div className={styles.cartHeader}>
          <h2>Your Cart</h2>
          <button className={styles.closeCart} onClick={onClose}>
            ×
          </button>
        </div>

        <div className={styles.cartItems}>
          {items.length === 0 ? (
            <p className={styles.emptyCart}>Your cart is empty</p>
          ) : (
            items.map((item) => (
              <div key={item.id} className={styles.cartItem}>
                <div className={styles.cartItemInfo}>
                  <div className={styles.cartItemName}>{item.product}</div>
                  <div className={styles.cartItemPrice}>
                    GH₵{item.price} x {item.quantity}
                  </div>
                </div>
                <button
                  className={styles.cartItemRemove}
                  onClick={() => onRemove(item.id)}
                >
                  ×
                </button>
              </div>
            ))
          )}
        </div>

        <div className={styles.cartFooter}>
          <div className={styles.cartTotal}>
            <strong>Total:</strong>
            <span>GH₵{total.toFixed(2)}</span>
          </div>
          <button className={styles.checkoutBtn} onClick={handleCheckout}>
            Checkout
          </button>
        </div>
      </div>
    </>
  )
}
