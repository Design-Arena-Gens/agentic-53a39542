'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import styles from './Contact.module.css'

export default function Contact() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  })

  const socialLinks = [
    { name: 'GitHub', url: '#', icon: 'github' },
    { name: 'LinkedIn', url: '#', icon: 'linkedin' },
    { name: 'Twitter', url: '#', icon: 'twitter' },
    { name: 'Email', url: 'mailto:hello@example.com', icon: 'email' },
  ]

  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.container} ref={ref}>
        <motion.div
          className={styles.label}
          initial={{ opacity: 0, x: -50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className={styles.labelNumber}>04</span>
          <span className={styles.labelText}>Get In Touch</span>
        </motion.div>

        <div className={styles.content}>
          <motion.div
            className={styles.textContent}
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className={styles.title}>
              Let's Build Something
              <span className={styles.highlight}> Amazing Together</span>
            </h2>

            <p className={styles.description}>
              I'm always interested in hearing about new projects and opportunities.
              Whether you have a question or just want to say hi, feel free to reach out!
            </p>

            <motion.a
              href="mailto:hello@example.com"
              className={styles.emailButton}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className={styles.emailText}>hello@example.com</span>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M7 17L17 7M17 7H7M17 7V17"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.a>

            <div className={styles.socialLinks}>
              {socialLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.url}
                  className={styles.socialLink}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  {link.name}
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            className={styles.visualContent}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className={styles.orbitContainer}>
              <div className={styles.centerDot} />
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className={styles.orbit}
                  style={{
                    width: `${150 + i * 100}px`,
                    height: `${150 + i * 100}px`,
                  }}
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 20 + i * 10,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                >
                  <div className={styles.orbitDot} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <motion.footer
        className={styles.footer}
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 1 }}
      >
        <div className={styles.footerContent}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} Software Engineer. All rights reserved.
          </p>
          <p className={styles.builtWith}>
            Built with <span className={styles.heart}>♥</span> using Next.js & Framer Motion
          </p>
        </div>
      </motion.footer>
    </section>
  )
}
