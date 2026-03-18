import React from 'react';
import { TrendingUp, TrendingDown, LucideIcon } from 'lucide-react';

interface InsightCardProps {
  type: 'success' | 'warning';
  icon?: LucideIcon;
  title: React.ReactNode;
  description: string;
}

export const InsightCard = ({ type, icon, title, description }: InsightCardProps) => {
  const isSuccess = type === 'success';
  const lower = description.toLowerCase();
  const isUp = /increased|increase|grew|growth|improved|expanding|expansion|stronger/.test(lower);
  const isDown = /declined|decline|decreased|decrease|dropped|drop/.test(lower);
  const isStable = !isUp && !isDown;

  const bgColor = isStable ? 'bg-yellow-50' : isSuccess ? 'bg-emerald-50' : 'bg-red-50';
  const borderColor = isStable ? 'border-yellow-200' : isSuccess ? 'border-emerald-100' : 'border-red-100';
  const DefaultIcon = isSuccess ? TrendingUp : TrendingDown;
  const Icon = icon || DefaultIcon;
  const iconColor = isSuccess ? 'text-emerald-600' : 'text-red-500';

  // Helper function to bold numbers and percentages in the description
  const formatDescription = (text: string) => {
    // Split by parts that should be bold: numbers with K/M, percentages, arrows, and single numbers
    const parts = text.split(/(\d+[KM]?|\d+\.\d+%?|[+\-]\d+\.\d+%|→|~\d+[KM]?|\(\d+\)|\([\+\-]\d+\.\d+%\))/);
    
    return parts.map((part, index) => {
      // Check if part is a number, percentage, arrow, or number with K/M
      if (/(\d+[KM]?|\d+\.\d+%?|[+\-]\d+\.\d+%|→|~\d+[KM]?|\(\d+\)|\([\+\-]\d+\.\d+%\))/.test(part)) {
        return <strong key={index} className="font-bold">{part}</strong>;
      }
      return <span key={index}>{part}</span>;
    });
  };

  return (
    <div className={`${isStable ? 'bg-yellow-50 border-yellow-200' : isUp ? 'bg-emerald-50 border-emerald-100' : 'bg-red-50 border-red-100'} border rounded-xl p-5 mb-4 last:mb-0 transition-all hover:shadow-sm`}>
      <div className="flex flex-col gap-2">
        <div className={`${iconColor}`}>
          {(() => {
            if (isStable) {
              return (
                <div className="text-yellow-500">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <line x1="3" y1="10" x2="17" y2="10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                  </svg>
                </div>
              );
            }
            const ResolvedIcon = isUp ? TrendingUp : TrendingDown;
            return <ResolvedIcon size={20} strokeWidth={2.5} className={isUp ? 'text-emerald-600' : 'text-red-500'} />;
          })()}
        </div>
        <div>
          <h4 className="font-bold text-gray-900 mb-1.5 text-sm leading-snug">
            {title}
          </h4>
          <p className="text-xs text-gray-600 leading-relaxed">
            {formatDescription(description)}
          </p>
        </div>
      </div>
    </div>
  );
};