'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useRef } from 'react'
import styles from './About.module.css'

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const x = useTransform(scrollYProgress, [0, 1], ['-10%', '10%'])

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  })

  return (
    <section id="about" className={styles.about} ref={containerRef}>
      <div className={styles.container} ref={ref}>
        <motion.div
          className={styles.label}
          initial={{ opacity: 0, x: -50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className={styles.labelNumber}>01</span>
          <span className={styles.labelText}>About Me</span>
        </motion.div>

        <div className={styles.content}>
          <motion.div
            className={styles.textContent}
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className={styles.title}>
              Transforming Ideas Into
              <span className={styles.highlight}> Powerful Solutions</span>
            </h2>

            <div className={styles.description}>
              <p>
                I'm a passionate software engineer with expertise in building robust,
                scalable applications across web and mobile platforms. With a strong
                foundation in both frontend and backend development, I specialize in
                creating seamless user experiences backed by solid architecture.
              </p>
              <p>
                My journey in software development has led me to master a diverse
                technology stack, allowing me to tackle complex challenges and deliver
                high-quality solutions that drive business value.
              </p>
            </div>

            <div className={styles.stats}>
              <div className={styles.stat}>
                <div className={styles.statNumber}>5+</div>
                <div className={styles.statLabel}>Years Experience</div>
              </div>
              <div className={styles.stat}>
                <div className={styles.statNumber}>50+</div>
                <div className={styles.statLabel}>Projects Completed</div>
              </div>
              <div className={styles.stat}>
                <div className={styles.statNumber}>10+</div>
                <div className={styles.statLabel}>Technologies</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className={styles.imageContent}
            style={{ x }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className={styles.imageWrapper}>
              <div className={styles.imagePlaceholder}>
                <div className={styles.codeBlock}>
                  <div className={styles.codeLine}>
                    <span className={styles.keyword}>const</span>{' '}
                    <span className={styles.variable}>developer</span> = {'{'}
                  </div>
                  <div className={styles.codeLine}>
                    {'  '}<span className={styles.property}>name:</span>{' '}
                    <span className={styles.string}>"Software Engineer"</span>,
                  </div>
                  <div className={styles.codeLine}>
                    {'  '}<span className={styles.property}>passion:</span>{' '}
                    <span className={styles.string}>"Building"</span>,
                  </div>
                  <div className={styles.codeLine}>
                    {'  '}<span className={styles.property}>mission:</span>{' '}
                    <span className={styles.string}>"Excellence"</span>
                  </div>
                  <div className={styles.codeLine}>{'}'}</div>
                </div>
              </div>
              <div className={styles.imageGlow} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
