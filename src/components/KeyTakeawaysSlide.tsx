import React from 'react';
import { TrendingUp, Search, Target, Sparkles, Monitor, Link } from 'lucide-react';

interface TakeawayCardProps {
  number: number;
  icon: React.ReactNode;
  iconBg: string;
  accentColor: string;
  badgeColor: string;
  title: string;
  metrics: { label: string; value: string; color: string }[];
  description: string;
}

const TakeawayCard: React.FC<TakeawayCardProps> = ({
  number,
  icon,
  iconBg,
  accentColor,
  badgeColor,
  title,
  metrics,
  description,
}) => (
  <div className={`bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col gap-3 relative overflow-hidden`}>
    {/* Accent bar */}
    <div className={`absolute top-0 left-0 right-0 h-0.5 ${accentColor}`} />

    <div className="flex items-start gap-3">
      {/* Number badge */}
      <div className={`flex-shrink-0 w-7 h-7 rounded-full ${badgeColor} flex items-center justify-center`}>
        <span className="text-[11px] font-bold text-white leading-none">{number}</span>
      </div>
      {/* Icon */}
      <div className={`flex-shrink-0 p-2 ${iconBg} rounded-xl`}>
        {icon}
      </div>
      {/* Title */}
      <h3 className="font-bold text-gray-900 text-sm leading-snug pt-0.5">{title}</h3>
    </div>

    {/* Metrics */}
    {metrics.length > 0 && (
      <div className="flex flex-wrap gap-2 pl-[60px]">
        {metrics.map((m, i) => (
          <div key={i} className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg ${m.color}`}>
            <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-wide">{m.label}</span>
            <span className="text-sm font-bold text-gray-900">{m.value}</span>
          </div>
        ))}
      </div>
    )}

    {/* Description */}
    <p className="text-xs text-gray-500 leading-relaxed pl-[60px]">{description}</p>
  </div>
);

export const KeyTakeawaysSlide: React.FC = () => {
  const takeaways: TakeawayCardProps[] = [
    {
      number: 1,
      icon: <TrendingUp size={18} className="text-emerald-600" />,
      iconBg: 'bg-emerald-50',
      accentColor: 'bg-emerald-400',
      badgeColor: 'bg-emerald-500',
      title: 'Strongest Organic Traffic Growth Among Competitors',
      metrics: [
        { label: 'Traffic Growth', value: '+6.3%', color: 'bg-emerald-50' },
      ],
      description:
        'Splashtop recorded steady organic traffic growth during the period, while major competitors such as TeamViewer and AnyDesk remained largely stable with minimal movement.',
    },
    {
      number: 2,
      icon: <Search size={18} className="text-blue-600" />,
      iconBg: 'bg-blue-50',
      accentColor: 'bg-blue-400',
      badgeColor: 'bg-blue-500',
      title: 'Fastest Growth in Non-Branded Traffic Visibility',
      metrics: [
        { label: 'Non-Branded Traffic', value: '~46%', color: 'bg-blue-50' },
      ],
      description:
        'Splashtop recorded the highest growth in non-branded traffic among competitors, reinforcing strong momentum in generic search visibility.',
    },
    {
      number: 3,
      icon: <Target size={18} className="text-violet-600" />,
      iconBg: 'bg-violet-50',
      accentColor: 'bg-violet-400',
      badgeColor: 'bg-violet-500',
      title: 'Strong Expansion in Overall Keyword Coverage',
      metrics: [
        { label: 'Keyword Coverage', value: '+14%', color: 'bg-violet-50' },
      ],
      description:
        'Splashtop increased its total keyword coverage by 14%, while TeamViewer remained largely stable and AnyDesk experienced a decline.',
    },
    {
      number: 4,
      icon: <Sparkles size={18} className="text-amber-600" />,
      iconBg: 'bg-amber-50',
      accentColor: 'bg-amber-400',
      badgeColor: 'bg-amber-500',
      title: 'Rapid Expansion in AI Overview: Visibility and Traffic',
      metrics: [
        { label: 'AI Keywords', value: '+76%', color: 'bg-amber-50' },
        { label: 'AI Traffic', value: '+211%', color: 'bg-orange-50' },
      ],
      description:
        'Splashtop recorded the highest growth in AI Overview keywords and AI-driven traffic, significantly outperforming competitors. TeamViewer showed moderate movement while AnyDesk remained relatively stable.',
    },
    {
      number: 5,
      icon: <Monitor size={18} className="text-cyan-600" />,
      iconBg: 'bg-cyan-50',
      accentColor: 'bg-cyan-400',
      badgeColor: 'bg-cyan-500',
      title: 'Remote Access Category: Strong Keyword Coverage and Traffic Growth',
      metrics: [
        { label: 'Traffic Growth', value: '+75%', color: 'bg-cyan-50' },
      ],
      description:
        'Splashtop maintained the largest keyword coverage in the Remote Access category, while also recording the highest traffic growth despite ranking second in overall traffic.',
    },
    {
      number: 6,
      icon: <Link size={18} className="text-rose-600" />,
      iconBg: 'bg-rose-50',
      accentColor: 'bg-rose-400',
      badgeColor: 'bg-rose-500',
      title: 'Positive Referring Domain Trend',
      metrics: [
        { label: 'Referring Domains', value: '+8.5%', color: 'bg-rose-50' },
      ],
      description:
        'Splashtop recorded the only increasing domain base among competitors. TeamViewer and AnyDesk both declined despite having a larger total domain count.',
    },
  ];

  return (
    <div className="flex flex-col gap-3">
      {/* Subtitle bar */}
      <div className="flex items-center gap-3 mb-1">
        <p className="text-sm text-gray-500 font-medium">Feb 2026 · Splashtop vs. Competitors</p>
        <div className="flex-1 h-px bg-gray-100" />
        <span className="text-[10px] font-bold tracking-widest text-gray-300 uppercase">6 Insights</span>
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {takeaways.map((t) => (
          <TakeawayCard key={t.number} {...t} />
        ))}
      </div>

      {/* Footer note */}
      <p className="text-[11px] text-gray-400 text-right mt-1">
        Source: Semrush &amp; Ahrefs | Country: US (AI Overview: WW)
      </p>
    </div>
  );
};
