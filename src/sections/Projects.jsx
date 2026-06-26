import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Container from '../components/Container';
import ProjectCard from '../components/ProjectCard';
import SectionHeading from '../components/SectionHeading';
import { projects } from '../data/projects';

// Extract unique categories and prepended 'All'
const categories = ['All', ...new Set(projects.map((p) => p.category))];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  // Filter projects by category
  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="relative overflow-hidden py-24">
      {/* Background Glow */}
      <div className="absolute right-0 top-1/2 h-[500px] w-[500px] rounded-full bg-accent/5 blur-[120px] pointer-events-none" />

      <Container className="relative z-10">
        <SectionHeading
          label="Projects"
          title="Featured Work"
          description="A selection of projects that showcase my full stack development skills."
        />

        {/* Category Filters */}
        <div className="mt-12 flex flex-wrap justify-center items-center gap-2">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`relative rounded-full px-6 py-2.5 text-sm font-semibold tracking-wide transition-colors duration-300 ${
                  isActive ? 'text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                {/* Sliding active pill indicator */}
                {isActive && (
                  <motion.div
                    layoutId="activeProjectCategory"
                    className="absolute inset-0 rounded-full bg-accent shadow-[0_4px_20px_rgba(124,108,240,0.35)]"
                    transition={{ type: 'spring', stiffness: 220, damping: 20 }}
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid with Layout Animations */}
        <motion.div 
          layout
          className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-2 xl:gap-10"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>
      </Container>
    </section>
  );
}
