import { motion } from 'framer-motion';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import SkillBadge from '../components/SkillBadge';
import { skillCategories } from '../data/skills';

// Stagger variants for the columns
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.1 },
  },
};

const columnVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 80, damping: 20 },
  },
};

// Stagger variants for the badges INSIDE the columns (the "waterfall" effect)
const badgeContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.3 },
  },
};

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden py-24">
      {/* Premium Atmospheric Background Glow */}
      <div className="absolute top-0 left-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/5 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 h-[600px] w-[600px] rounded-full bg-purple-900/10 blur-[150px] pointer-events-none" />

      <Container className="relative z-10">
        <SectionHeading
          label="Skills"
          title="Technologies I Work With"
          description="A curated toolkit for building robust, scalable, and beautiful digital experiences."
        />

        {/* The 3 Glass Columns */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              variants={columnVariants}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/5 bg-surface-elevated/20 p-8 backdrop-blur-xl shadow-2xl transition-all duration-500 hover:border-white/10 hover:bg-surface-elevated/40"
            >
              {/* Subtle top border highlight for the column */}
              <div className="absolute top-0 left-1/2 h-px w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-50 transition-opacity duration-500 group-hover:opacity-100" />
              
              <h3 className="mb-8 text-xl font-bold tracking-tight text-white text-center">
                {category.title}
              </h3>
              
              {/* Waterfall Grid for Badges */}
              <motion.div 
                variants={badgeContainerVariants}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3"
              >
                {category.skills.map((skill) => (
                  <SkillBadge key={skill.name} skill={skill} />
                ))}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
