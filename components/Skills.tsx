'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import styles from './Skills.module.css'

export default function Skills() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const skillCategories = [
    {
      title: 'Frontend',
      skills: ['React', 'MongoDB', 'Express.js', 'Node.js', 'Flutter'],
    },
    {
      title: 'Backend',
      skills: ['C#', '.NET Core', 'Node.js', 'Express.js', 'RESTful APIs'],
    },
    {
      title: 'Database',
      skills: ['SQL Server', 'MySQL', 'MongoDB', 'Firebase', 'Supabase'],
    },
    {
      title: 'Mobile',
      skills: ['Flutter', 'React Native', 'iOS', 'Android', 'Cross-platform'],
    },
  ]

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  }

  return (
    <section id="skills" className={styles.skills}>
      <div className={styles.container} ref={ref}>
        <motion.div
          className={styles.label}
          initial={{ opacity: 0, x: -50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className={styles.labelNumber}>02</span>
          <span className={styles.labelText}>Tech Stack</span>
        </motion.div>

        <motion.h2
          className={styles.title}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Technologies I Work With
        </motion.h2>

        <motion.div
          className={styles.grid}
          variants={container}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              className={styles.card}
              variants={item}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <div className={styles.cardHeader}>
                <h3 className={styles.categoryTitle}>{category.title}</h3>
                <div className={styles.categoryIcon}>
                  {String(index + 1).padStart(2, '0')}
                </div>
              </div>
              <ul className={styles.skillList}>
                {category.skills.map((skill, skillIndex) => (
                  <motion.li
                    key={skill}
                    className={styles.skillItem}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.4 + skillIndex * 0.1 }}
                  >
                    <span className={styles.skillDot} />
                    {skill}
                  </motion.li>
                ))}
              </ul>
              <div className={styles.cardGlow} />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className={styles.techMarquee}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.8 }}
        >
          <div className={styles.marqueeContent}>
            {[...Array(2)].map((_, i) => (
              <div key={i} className={styles.marqueeRow}>
                {['MERN', 'C#', '.NET', 'Flutter', 'SQL', 'Firebase', 'Supabase', 'MySQL'].map(
                  (tech, index) => (
                    <span key={`${i}-${index}`} className={styles.marqueeItem}>
                      {tech}
                    </span>
                  )
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
