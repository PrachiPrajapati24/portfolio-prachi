import { motion } from 'framer-motion';

// Animation for individual badge pop-in
const badgeVariants = {
  hidden: { opacity: 0, scale: 0.8, y: 10 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 150, damping: 12 },
  },
};

export default function SkillBadge({ skill }) {
  const Icon = skill.icon;
  
  return (
    <motion.div
      variants={badgeVariants}
      className="group relative flex items-center gap-3 overflow-hidden rounded-xl border border-white/5 bg-surface-elevated/40 px-4 py-3 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-white/20 hover:bg-surface-elevated/80"
    >
      {/* Dynamic Glow Effect on Hover (using the skill's specific color) */}
      <div 
        className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-10 blur-xl pointer-events-none"
        style={{ backgroundColor: skill.color }}
      />
      
      <div 
        className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface-card border border-white/5 shadow-inner transition-transform duration-300 group-hover:scale-110"
      >
        <Icon size={18} style={{ color: skill.color }} className="drop-shadow-sm" />
      </div>
      
      <span className="text-sm font-medium text-gray-300 transition-colors duration-300 group-hover:text-white">
        {skill.name}
      </span>
    </motion.div>
  );
}
