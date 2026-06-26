import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

export default function SectionHeading({ label, title, description, className }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.4 }}
      className={cn('mb-12 max-w-2xl', className)}
    >
      {label && (
        <p className="mb-2 text-sm font-medium uppercase tracking-widest text-accent-light">
          {label}
        </p>
      )}
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 text-base leading-relaxed text-muted">{description}</p>}
    </motion.div>
  );
}
