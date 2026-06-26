import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { profile } from '../data/profile';
import { cn } from '../utils/cn';

const iconMap = {
  github: FaGithub,
  linkedin: FaLinkedin,
  email: FaEnvelope,
};

export default function SocialLinks({ className, iconSize = 18 }) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      {Object.entries(profile.social).map(([key, url]) => {
        const Icon = iconMap[key];
        return (
          <a
            key={key}
            href={url}
            target={key === 'email' ? undefined : '_blank'}
            rel={key === 'email' ? undefined : 'noopener noreferrer'}
            aria-label={key}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface-card text-muted transition-colors hover:border-accent/50 hover:text-white"
          >
            <Icon size={iconSize} />
          </a>
        );
      })}
    </div>
  );
}
