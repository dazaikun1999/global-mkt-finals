import { Globe, Megaphone, Ship, Tag } from 'lucide-react';
import { ChapterData } from '../types/study';

interface ChapterIconProps {
  iconName: ChapterData['iconName'];
  className?: string;
  strokeWidth?: number;
}

export function ChapterIcon({ iconName, className = 'h-5 w-5', strokeWidth = 1.9 }: ChapterIconProps) {
  switch (iconName) {
    case 'ship':
      return <Ship className={className} strokeWidth={strokeWidth} />;
    case 'globe':
      return <Globe className={className} strokeWidth={strokeWidth} />;
    case 'tag':
      return <Tag className={className} strokeWidth={strokeWidth} />;
    case 'megaphone':
      return <Megaphone className={className} strokeWidth={strokeWidth} />;
  }
}
