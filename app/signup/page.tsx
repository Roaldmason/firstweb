'use client'

import Link from 'next/link'
import styles from '@/styles/auth.module.css'

export default function SignUp() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert('Signup functionality ready for backend integration!')
  }

  return (
    <div className={styles.authContainer}>
      <div className={styles.authCard}>
        <Link href="/" className={styles.backLink}>
          ← Back to Home
        </Link>

        <div className={styles.authHeader}>
          <h1>Join KFC</h1>
          <p>Create your account to start ordering</p>
        </div>

        <form onSubmit={handleSubmit} className={styles.authForm}>
          <div className={styles.formGroup}>
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="phone">Phone Number</label>
            <input
              type="tel"
              id="phone"
              placeholder="Enter your phone number"
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              placeholder="Create a password"
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              placeholder="Confirm your password"
              required
            />
          </div>

          <div className={styles.rememberMe}>
            <input type="checkbox" id="terms" required />
            <label htmlFor="terms">
              I agree to the{' '}
              <a href="#" className={styles.forgotLink}>
                Terms and Conditions
              </a>
            </label>
          </div>

          <button type="submit" className={styles.submitBtn}>
            Create Account
          </button>
        </form>

        <div className={styles.socialLogin}>
          <p>Or continue with</p>
          <div className={styles.socialButtons}>
            <button className={styles.socialBtn}>Google</button>
            <button className={styles.socialBtn}>Facebook</button>
          </div>
        </div>

        <p className={styles.switchAuth}>
          Already have an account?{' '}
          <Link href="/login" className={styles.switchLink}>
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}
