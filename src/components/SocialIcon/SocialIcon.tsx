import { Github, Instagram, Linkedin } from 'lucide-react';
import type { SocialLink } from '../../data/siteData';

interface SocialIconProps {
  id: SocialLink['id'];
  className?: string;
  strokeWidth?: number;
}

export function SocialIcon({ id, className = 'h-4 w-4', strokeWidth = 1.8 }: SocialIconProps) {
  switch (id) {
    case 'github':
      return <Github className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'linkedin':
      return <Linkedin className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'instagram':
      return <Instagram className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
  }
}
