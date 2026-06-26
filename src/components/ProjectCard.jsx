import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';
import Button from './Button';

export default function ProjectCard({ project }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.95, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: 30 }}
      transition={{ type: 'spring', stiffness: 100, damping: 15 }}
      whileHover={{ y: -6 }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-white/5 bg-surface-elevated/20 backdrop-blur-md transition-all duration-500 hover:border-white/15 hover:shadow-[0_15px_40px_rgba(0,0,0,0.4)]"
    >
      {/* Background Radial Spot Glow */}
      <div 
        className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-[0.07] blur-3xl pointer-events-none"
        style={{ 
          background: `radial-gradient(circle at 50% 50%, ${project.color} 0%, transparent 70%)` 
        }}
      />

      {/* Abstract Tech-themed SVG Thumbnail Header */}
      <div className="relative h-44 w-full overflow-hidden bg-surface-card/60">
        {/* Subtle grid pattern inside the thumbnail */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none" />
        
        {/* SVG Graphic with dynamic gradient color mapping */}
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id={`grad-${project.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={project.color} stopOpacity="0.8" />
              <stop offset="50%" stopColor="#1e1b4b" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#09090b" stopOpacity="0.9" />
            </linearGradient>
            <linearGradient id={`grad-glow-${project.id}`} x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.15" />
              <stop offset="100%" stopColor={project.color} stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Decorative fluid shape paths */}
          <path 
            d="M0 100 C 100 40, 200 150, 300 80 C 400 10, 500 120, 600 50 L600 176 L0 176 Z" 
            fill={`url(#grad-${project.id})`} 
            className="transition-all duration-700 ease-out group-hover:translate-y-[-5px] group-hover:scale-y-[1.05]"
          />
          <path 
            d="M0 60 C 150 120, 250 20, 450 140 C 550 200, 600 90, 600 90 L600 176 L0 176 Z" 
            fill={`url(#grad-glow-${project.id})`}
            className="transition-all duration-700 ease-out group-hover:translate-y-[-10px] group-hover:scale-y-[1.1]"
          />
          <circle 
            cx="80%" 
            cy="30%" 
            r="30" 
            fill={project.color} 
            className="opacity-20 blur-md transition-transform duration-700 group-hover:translate-x-[-15px]" 
          />
        </svg>

        {/* Small Project Code Tag overlay */}
        <div className="absolute top-4 left-4 rounded-full border border-white/10 bg-surface/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-gray-300 backdrop-blur-md">
          {project.category}
        </div>
      </div>

      {/* Content Area */}
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <div className="mb-4 flex items-start justify-between gap-4">
          <h3 className="text-xl font-bold text-white transition-colors duration-300 group-hover:text-white">
            {project.title}
          </h3>
          <div className="flex shrink-0 gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} GitHub`}
              className="text-muted transition-all duration-300 hover:text-white hover:scale-110"
            >
              <FaGithub size={20} />
            </a>
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live demo`}
              className="text-muted transition-all duration-300 hover:text-white hover:scale-110"
            >
              <FaExternalLinkAlt size={18} />
            </a>
          </div>
        </div>

        <p className="mb-6 flex-1 text-sm leading-relaxed text-gray-400">
          {project.description}
        </p>

        {/* Tags */}
        <div className="mb-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-lg border border-white/5 bg-white/5 px-2.5 py-1 text-xs text-gray-400 transition-all duration-300 hover:border-white/15 hover:text-white"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-4">
          <Button 
            href={project.github} 
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary" 
            className="flex-1 text-xs font-semibold py-3 border border-white/10 hover:bg-white/5"
          >
            <FaGithub size={14} />
            Code
          </Button>
          
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-xs font-semibold text-center py-3 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 hover:scale-[1.03] text-white"
            style={{ 
              backgroundColor: project.color,
              boxShadow: `0 4px 14px -3px ${project.color}60`
            }}
          >
            <FaExternalLinkAlt size={12} />
            Live Demo
          </a>
        </div>
      </div>
    </motion.article>
  );
}
