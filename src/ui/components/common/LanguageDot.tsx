import React from 'react';

interface LanguageDotProps {
  language: string;
  color?: string;
  className?: string;
}

const defaultColors: Record<string, string> = {
  Go: '#00ADD8',
  Golang: '#00ADD8',
  TypeScript: '#3178C6',
  JavaScript: '#F7DF1E',
  Python: '#3572A5',
  Java: '#B07219',
  React: '#61DAFB',
  PostgreSQL: '#336791',
  HTML: '#e34c26',
  CSS: '#563d7c'
};

export const LanguageDot: React.FC<LanguageDotProps> = ({ language, color, className = '' }) => {
  const dotColor = color || defaultColors[language] || '#8b949e';

  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <span
        className="w-3 h-3 rounded-full inline-block flex-shrink-0"
        style={{ backgroundColor: dotColor }}
      />
      <span className="text-xs text-[#8b949e] font-medium">{language}</span>
    </span>
  );
};
