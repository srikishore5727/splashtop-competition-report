import React, { useState } from 'react';
import { Home, Lightbulb, X } from 'lucide-react';
import breadcrumbImage from 'figma:asset/332d4597eb3c7c75753593a51e27daefccfa641d.png';
import anydeskPricing from 'figma:asset/a6e589420b5f4e5c5bdf105747e0b086f1a8af41.png';
import teamviewerAI from 'figma:asset/529dd65de9a1489191daec5408cc721ee54254c0.png';
import teamviewerHomepage from 'figma:asset/0be945a8dfbd293d43ea62461cc554eed1e8d809.png';
import teamviewerBitsight from 'figma:asset/882403a04ebe368e832dacafd450eb6eb8f76e60.png';
import teamviewerProductPage from 'figma:asset/7905a36fb6275523764c44275432c054a09cf133.png';
import zohoAssist from 'figma:asset/a3c1b68ff865cbc7d9efd68c39cbcab595d3544b.png';
import teamviewerTrends from 'figma:asset/bf68b7f322bf5143e2d4f6818d02cf67e0d9df40.png';
import employeeExperience from 'figma:asset/a060b91821609c410ff4e309dfed4d3c1ed408c1.png';
import preDigitalEmployee from 'figma:asset/98744c99d8843b8cfe1bff96ce096d3205855a58.png';
import zeroTrustAttacks from 'figma:asset/8214b89bbb643e8abf228de90a0c5ba855fb0a7a.png';
import zeroTrustThreats from 'figma:asset/37c6c0d59c6cf0d918d17dd01f95c0a698fdb631.png';
import otSecurity from 'figma:asset/be3251c0d2fec0a372f58346e04225278c17b683.png';

type TabType = 'breadcrumbs' | 'takeaways';

interface TabCardProps {
  icon: React.ReactNode;
  title: string;
  company: string;
  bgColor: string;
  iconBgColor: string;
  isActive: boolean;
  onClick: () => void;
}

const TabCard: React.FC<TabCardProps> = ({ icon, title, company, bgColor, iconBgColor, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-start gap-3 p-4 rounded-xl border-2 transition-all text-left ${
      isActive 
        ? `${bgColor} border-gray-300 shadow-md` 
        : 'bg-white border-gray-200 hover:border-gray-300 hover:shadow-sm'
    }`}
  >
    <div className={`p-2 ${iconBgColor} rounded-lg flex-shrink-0`}>
      {icon}
    </div>
    <div className="flex-1 min-w-0">
      <h3 className="font-bold text-gray-900 text-sm leading-tight mb-1">{title}</h3>
      <p className="text-xs text-blue-600 font-medium">{company}</p>
    </div>
  </button>
);

export const CompetitionWebsiteFindings: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('breadcrumbs');
  const [fullscreenImage, setFullscreenImage] = useState<string | null>(null);

  // Close fullscreen on Escape key
  React.useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setFullscreenImage(null);
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, []);

  return (
    <>
      {/* Fullscreen Image Modal */}
      {fullscreenImage && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-95 z-50 flex items-center justify-center p-4"
          onClick={() => setFullscreenImage(null)}
        >
          <button
            onClick={() => setFullscreenImage(null)}
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors"
          >
            <X size={32} />
          </button>
          <img 
            src={fullscreenImage} 
            alt="Fullscreen view" 
            className="max-w-full max-h-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* Header */}
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-900 mb-1">
          Web Experience
        </h2>
        <p className="text-sm text-blue-600 font-medium">Strategic Observations from Competitor Websites</p>
      </div>

      {/* Tab Cards */}
      <div className="mb-6">
        <div className="flex justify-center gap-4">
          <TabCard
            icon={<Home size={20} className="text-red-500" />}
            title="Home Page Updates"
            company="TeamViewer & Zoho"
            bgColor="bg-red-50"
            iconBgColor="bg-red-100"
            isActive={activeTab === 'breadcrumbs'}
            onClick={() => setActiveTab('breadcrumbs')}
          />
          <TabCard
            icon={<Lightbulb size={20} className="text-yellow-600" />}
            title="Product Page Update"
            company="TeamViewer"
            bgColor="bg-yellow-50"
            iconBgColor="bg-yellow-100"
            isActive={activeTab === 'takeaways'}
            onClick={() => setActiveTab('takeaways')}
          />
        </div>
      </div>

      {/* Content Area - No internal scrolling, let parent handle it */}
      <div className="pb-8">
        {/* Conditional Tab Content */}
        {activeTab === 'takeaways' && (
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Lightbulb size={20} className="text-yellow-600" />
              Product Page Update
            </h3>
            <div className="space-y-3 flex flex-col items-center text-center">
              <div className="flex items-start gap-2 justify-center">
                <span className="text-xs font-semibold text-blue-600 flex-shrink-0">Page URL:</span>
                <a href="https://www.teamviewer.com/en-in/products/remote/use-cases/remote-support/" target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 hover:underline break-all">
                  https://www.teamviewer.com/en-in/products/remote/use-cases/remote-support/
                </a>
              </div>
              <p className="text-sm text-gray-700">
                <span className="font-semibold text-gray-900">TeamViewer</span> is having an Interactive Product selector in the product page followed by getting back to the suitable product page.
              </p>
              <div className="border border-gray-200 rounded-lg overflow-hidden max-w-4xl w-full">
                <img
                  src={teamviewerProductPage}
                  alt="TeamViewer interactive product selector"
                  className="w-full h-auto max-h-[400px] object-contain cursor-pointer hover:opacity-90 transition-opacity"
                  onClick={() => setFullscreenImage(teamviewerProductPage)}
                />
              </div>
            </div>
          </div>
        )}

        {/* Additional Sections Below */}
        {activeTab === 'breadcrumbs' && (
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Home size={20} className="text-blue-600" />
              Home Page Updates
            </h3>
            <div className="space-y-3 flex flex-col items-center text-center">
              <div className="flex items-start gap-2 justify-center">
                <span className="text-xs font-semibold text-blue-600 flex-shrink-0">Page URL:</span>
                <a href="https://www.teamviewer.com/en-in/" target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 hover:underline">
                  https://www.teamviewer.com/en-in/
                </a>
              </div>
              <p className="text-sm text-gray-700">
                <span className="font-semibold text-gray-900">TeamViewer</span> has introduced a BitSight security rating badge on the homepage as a trust signal to highlight their security posture.
              </p>
              <div className="border border-gray-200 rounded-lg overflow-hidden max-w-4xl">
                <img
                  src={teamviewerBitsight}
                  alt="TeamViewer BitSight security rating badge"
                  className="w-full h-auto max-h-[400px] object-contain cursor-pointer hover:opacity-90 transition-opacity"
                  onClick={() => setFullscreenImage(teamviewerBitsight)}
                />
              </div>
              <p className="text-sm text-gray-700 my-4">
                Additionally, the homepage messaging has been updated to emphasize cost savings, with a direct link to the landing page of their current campaign.
              </p>
              <div className="border border-gray-200 rounded-lg overflow-hidden max-w-4xl">
                <img
                  src={teamviewerHomepage}
                  alt="TeamViewer home page cost savings campaign"
                  className="w-full h-auto max-h-[400px] object-contain cursor-pointer hover:opacity-90 transition-opacity"
                  onClick={() => setFullscreenImage(teamviewerHomepage)}
                />
              </div>

              {/* Zoho Section */}
              <div className="pt-6 border-t border-gray-200 space-y-3">
                <div className="flex items-start gap-2 justify-center">
                  <span className="text-xs font-semibold text-blue-600 flex-shrink-0">Page URL:</span>
                  <a href="https://www.zoho.com/assist/" target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 hover:underline">
                    https://www.zoho.com/assist/
                  </a>
                </div>
                <p className="text-sm text-gray-700">
                  <span className="font-semibold text-gray-900">Zoho Assist</span> has relevant external links for the trust markers in their homepage, like G2.
                </p>
                <div className="border border-gray-200 rounded-lg overflow-hidden max-w-4xl">
                  <img
                    src={zohoAssist}
                    alt="Zoho Assist trust markers and ratings"
                    className="w-full h-auto max-h-[400px] object-contain cursor-pointer hover:opacity-90 transition-opacity"
                    onClick={() => setFullscreenImage(zohoAssist)}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};