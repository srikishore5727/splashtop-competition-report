import React from 'react';
import { ExternalLink, FileText, Target } from 'lucide-react';

interface PageItem {
  category: string;
  title: string;
  url: string;
  date: string;
}

interface CompetitorData {
  name: string;
  count: number;
  pages: PageItem[];
}

const data: Record<string, CompetitorData> = {
  teamviewer: {
    name: 'Team Viewer',
    count: 6,
    pages: [
      {
        category: 'IT NEWS',
        title: 'IT News & Research Roundup – February',
        url: 'https://www.teamviewer.com/en-us/insights/it-news-research-roundup-february/',
        date: 'Feb 2026'
      },
      {
        category: 'IT OPERATIONS',
        title: 'IT Beyond Mean Time to Resolution',
        url: 'https://www.teamviewer.com/en-us/insights/it-beyond-mean-time-to-resolution/',
        date: 'Feb 2026'
      },
      {
        category: 'DEX / COMPLIANCE',
        title: 'Proactive DEX IT Compliance in Financial Services',
        url: 'https://www.teamviewer.com/en-us/insights/proactive-dex-it-compliance-financial-services/',
        date: 'Feb 2026'
      },
      {
        category: 'EMPLOYEE EXPERIENCE',
        title: 'Evolution of Employee Experience',
        url: 'https://www.teamviewer.com/en-us/insights/evolution-of-employee-experience/',
        date: 'Feb 2026'
      },
      {
        category: 'DIGITAL WORKPLACE',
        title: '3 Metrics for Defining Digital Workplace Success',
        url: 'https://www.teamviewer.com/en-us/insights/3-metrics-for-defining-digital-workplace-success/',
        date: 'Feb 2026'
      },
      {
        category: 'INDUSTRIAL OPERATIONS',
        title: 'Digital Future of Industrial and Operational Work',
        url: 'https://www.teamviewer.com/en-us/insights/digital-future-of-industrial-and-operational-work/',
        date: 'Feb 2026'
      }
    ]
  },
  beyondtrust: {
    name: 'BeyondTrust',
    count: 8,
    pages: [
      {
        category: 'DATASHEET',
        title: 'Executive Summary',
        url: 'https://www.beyondtrust.com/resources/datasheets/executive-summary',
        date: '25/02/2026'
      },
      {
        category: 'WHITEPAPER / OT SECURITY',
        title: 'Operational Technology Cybersecurity Assessment',
        url: 'https://www.beyondtrust.com/resources/whitepapers/operational-technology-cybersecurity-assessment',
        date: '27/01/2026'
      },
      {
        category: 'WHITEPAPER / PRIVILEGED ACCESS',
        title: 'Paths to Privilege Explained',
        url: 'https://www.beyondtrust.com/resources/whitepapers/paths-to-privilege-explained',
        date: '19/02/2026'
      },
      {
        category: 'WEBINAR / REMOTE ACCESS',
        title: '2026 February Product Road Map – Privileged Remote Access',
        url: 'https://www.beyondtrust.com/webinars/2026-february-product-road-map-privileged-remote-access',
        date: '12/02/2026'
      },
      {
        category: 'BRAND / IDENTITY',
        title: 'Avecto Brand',
        url: 'https://www.beyondtrust.com/brand/avecto',
        date: '06/03/2026'
      },
      {
        category: 'TRUST CENTER',
        title: 'Trust Center Documentation',
        url: 'https://www.beyondtrust.com/trust-center/documentation',
        date: '25/02/2026'
      },
      {
        category: 'SECURITY ADVISORY',
        title: 'Trust Center Security Advisories',
        url: 'https://www.beyondtrust.com/trust-center/security-advisories',
        date: '11/02/2026'
      },
      {
        category: 'SECURITY ADVISORY',
        title: 'Security Advisory BT26-01',
        url: 'https://www.beyondtrust.com/trust-center/security-advisories/bt26-01',
        date: '02/02/2026'
      }
    ]
  }
};

export const SiteMapCompetitorsSlide = () => {
  const [activeTab, setActiveTab] = React.useState<'teamviewer' | 'beyondtrust'>('teamviewer');

  const currentData = data[activeTab];

  const isHighlighted = (_title: string) => false;

  return (
    <div className="flex-1 flex flex-col h-full bg-white font-sans overflow-hidden">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 tracking-tight">Content Gap</h2>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 p-1 bg-gray-100 rounded-xl w-fit">
        <button
          onClick={() => setActiveTab('teamviewer')}
          className={`px-6 py-2 text-sm font-semibold rounded-lg transition-all ${activeTab === 'teamviewer' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
        >
          TeamViewer
        </button>
        <button
          onClick={() => setActiveTab('beyondtrust')}
          className={`px-6 py-2 text-sm font-semibold rounded-lg transition-all ${activeTab === 'beyondtrust' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
        >
          BeyondTrust
        </button>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
        <div className="space-y-6 pb-8">
          {/* Blue Grid Section */}
          <div className="bg-[#f2f7ff] border border-[#d1e3ff] rounded-2xl p-8 relative">
            <div className="flex items-start gap-4 mb-8">
              <div className="w-12 h-12 rounded-xl bg-[#2196f3] flex items-center justify-center flex-shrink-0">
                <FileText className="text-white" size={24} />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  New Pages Added in Feb 2026
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {activeTab === 'teamviewer'
                    ? 'Recent content expansion focusing on IT operations, DEX compliance, employee experience, and industrial work.'
                    : 'Recent content expansion covering datasheets, whitepapers, webinars, trust center docs, and security advisories.'}
                </p>
              </div>
              <div className="px-3 py-1 bg-[#2196f3] text-white text-[10px] font-bold rounded-full uppercase tracking-wider">
                {currentData.count} NEW PAGES
              </div>
            </div>

            {/* Grid of Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentData.pages.map((page, index) => (
                <a
                  key={index}
                  href={page.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`bg-white border rounded-xl p-5 group hover:shadow-md transition-all flex flex-col relative ${isHighlighted(page.title) ? 'border-2 border-orange-500 shadow-lg ring-2 ring-orange-100' : 'border-gray-100'}`}
                >
                  {isHighlighted(page.title) && (
                    <div className="absolute -top-2 -right-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white px-3 py-1 rounded-full flex items-center gap-1.5 shadow-lg">
                      <Target size={12} className="flex-shrink-0" />
                      <span className="text-[10px] font-bold uppercase tracking-wider">Target Opportunity</span>
                    </div>
                  )}
                  <div className="flex justify-between items-start mb-2">
                    <p className={`text-[10px] font-bold uppercase tracking-widest transition-colors ${isHighlighted(page.title) ? 'text-orange-500' : 'text-gray-400 group-hover:text-[#2196f3]'}`}>
                      {page.category}
                    </p>
                    <ExternalLink size={16} className={`transition-colors flex-shrink-0 ${isHighlighted(page.title) ? 'text-orange-500' : 'text-gray-300 group-hover:text-[#2196f3]'}`} />
                  </div>
                  <h4 className="text-[15px] font-bold text-gray-900 leading-tight mb-2">
                    {page.title}
                  </h4>
                  <p className="text-[11px] text-gray-400 font-medium">
                    Published: {page.date}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
