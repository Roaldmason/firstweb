import Image from 'next/image'
import styles from '@/styles/footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>
        <div className={styles.footerSection}>
          <Image
            src="/images/download (3).png"
            alt="KFC Logo"
            width={80}
            height={80}
            className={styles.footerLogo}
          />
        </div>

        <div className={styles.footerSection}>
          <h3>Company</h3>
          <ul>
            <li>
              <a href="#">About KFC</a>
            </li>
            <li>
              <a href="#">Our Menu</a>
            </li>
            <li>
              <a href="#">Our Taste</a>
            </li>
            <li>
              <a href="#">Add Hope</a>
            </li>
          </ul>
        </div>

        <div className={styles.footerSection}>
          <h3>Contact Us</h3>
          <ul className={styles.socialLinks}>
            <li>
              <a href="#" className={styles.socialLink}>
                <Image
                  src="/images/whatsapp-brands-solid-full.svg"
                  alt="WhatsApp"
                  width={20}
                  height={20}
                />
                WhatsApp
              </a>
            </li>
            <li>
              <a
                href="mailto:yahyamohsuraj@gmail.com"
                className={styles.socialLink}
              >
                <Image
                  src="/images/envelope-solid-full.svg"
                  alt="Email"
                  width={20}
                  height={20}
                />
                Email
              </a>
            </li>
            <li>
              <a href="#" className={styles.socialLink}>
                <Image
                  src="/images/instagram-brands-solid-full.svg"
                  alt="Instagram"
                  width={20}
                  height={20}
                />
                Instagram
              </a>
            </li>
            <li>
              <a href="#" className={styles.socialLink}>
                <Image
                  src="/images/youtube-brands-solid-full.svg"
                  alt="YouTube"
                  width={20}
                  height={20}
                />
                YouTube
              </a>
            </li>
            <li>
              <a href="#" className={styles.socialLink}>
                <Image
                  src="/images/linkedin-brands-solid-full.svg"
                  alt="LinkedIn"
                  width={20}
                  height={20}
                />
                LinkedIn
              </a>
            </li>
          </ul>
        </div>

        <div className={styles.footerSection}>
          <h3>Legal</h3>
          <ul>
            <li>
              <a href="#">Terms of Use</a>
            </li>
            <li>
              <a href="#">Privacy Policy</a>
            </li>
            <li>
              <a href="#">Return Policy</a>
            </li>
          </ul>
        </div>

        <div className={styles.footerSection}>
          <h3>Others</h3>
          <ul>
            <li>
              <a href="#">Store Location</a>
            </li>
            <li>
              <a href="#">Find KFC</a>
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <p>&copy; 2026 KFC Corporation. All rights reserved. &trade;</p>
        <p>Version 3.0.0</p>
      </div>
    </footer>
  )
}
