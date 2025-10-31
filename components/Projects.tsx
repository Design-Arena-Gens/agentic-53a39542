'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useRef } from 'react'
import styles from './Projects.module.css'

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const projects = [
    {
      title: 'E-Commerce Platform',
      description:
        'Full-stack e-commerce solution with real-time inventory management, payment processing, and analytics dashboard built with MERN stack.',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Firebase'],
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    },
    {
      title: 'Healthcare Management System',
      description:
        'Enterprise healthcare application with patient records, appointment scheduling, and telemedicine features using .NET and SQL Server.',
      tech: ['C#', '.NET Core', 'SQL Server', 'Azure', 'SignalR'],
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    },
    {
      title: 'Mobile Banking App',
      description:
        'Cross-platform mobile banking application with biometric authentication, real-time transactions, and budget tracking built with Flutter.',
      tech: ['Flutter', 'Firebase', 'REST API', 'SQLite', 'Dart'],
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    },
    {
      title: 'Social Media Dashboard',
      description:
        'Analytics dashboard for social media management with real-time data visualization, scheduling, and engagement tracking using Supabase.',
      tech: ['React', 'Supabase', 'Next.js', 'TypeScript', 'Chart.js'],
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    },
  ]

  return (
    <section id="projects" className={styles.projects} ref={containerRef}>
      <div className={styles.container} ref={ref}>
        <motion.div
          className={styles.label}
          initial={{ opacity: 0, x: -50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className={styles.labelNumber}>03</span>
          <span className={styles.labelText}>Featured Work</span>
        </motion.div>

        <motion.h2
          className={styles.title}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Selected Projects
        </motion.h2>

        <div className={styles.projectsList}>
          {projects.map((project, index) => {
            const y = useTransform(
              scrollYProgress,
              [0.2 + index * 0.1, 0.6 + index * 0.1],
              [100, -100]
            )

            return (
              <motion.div
                key={project.title}
                className={styles.projectCard}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.3 + index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <motion.div
                  className={styles.projectNumber}
                  style={{ y }}
                >
                  {String(index + 1).padStart(2, '0')}
                </motion.div>

                <div className={styles.projectContent}>
                  <div className={styles.projectHeader}>
                    <h3 className={styles.projectTitle}>{project.title}</h3>
                    <motion.div
                      className={styles.projectIcon}
                      whileHover={{ rotate: 45, scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                    >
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
                    </motion.div>
                  </div>

                  <p className={styles.projectDescription}>{project.description}</p>

                  <div className={styles.projectTech}>
                    {project.tech.map((tech) => (
                      <span key={tech} className={styles.techTag}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  className={styles.projectGradient}
                  style={{ background: project.gradient }}
                />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
