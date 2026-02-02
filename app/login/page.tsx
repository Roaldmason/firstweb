'use client'

import Link from 'next/link'
import styles from '@/styles/auth.module.css'

export default function Login() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert('Login functionality ready for backend integration!')
  }

  return (
    <div className={styles.authContainer}>
      <div className={styles.authCard}>
        <Link href="/" className={styles.backLink}>
          ← Back to Home
        </Link>

        <div className={styles.authHeader}>
          <h1>Welcome Back</h1>
          <p>Sign in to your KFC account</p>
        </div>

        <form onSubmit={handleSubmit} className={styles.authForm}>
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
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              required
            />
          </div>

          <div className={styles.rememberMe}>
            <input type="checkbox" id="remember" />
            <label htmlFor="remember">Remember me</label>
            <a href="#" className={styles.forgotLink}>
              Forgot password?
            </a>
          </div>

          <button type="submit" className={styles.submitBtn}>
            Sign In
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
          Don't have an account?{' '}
          <Link href="/signup" className={styles.switchLink}>
            Sign up
          </Link>
        </p>
      </div>
    </div>
  )
}
