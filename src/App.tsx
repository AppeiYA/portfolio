import React from 'react';
import { PortfolioProvider } from './context/PortfolioContext';
import { Header } from './ui/components/layout/Header';
import { Sidebar } from './ui/components/layout/Sidebar';
import { MainContainer } from './ui/components/layout/MainContainer';
import { ProjectDetailModal } from './ui/components/projects/ProjectDetailModal';
import { ContactIssueDrawer } from './ui/components/contact/ContactIssueDrawer';

export const App: React.FC = () => {
  return (
    <PortfolioProvider>
      <div className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans antialiased selection:bg-[#238636] selection:text-white flex flex-col">
        <Header />
        
        {/* Whole Project Main Layout Container with Generous Side Padding */}
        <div className="w-full max-w-[1700px] mx-auto px-6 sm:px-12 lg:px-16 xl:px-24 py-8 flex-1 flex flex-col lg:flex-row gap-8 lg:gap-12">
          <aside className="w-full lg:w-72 flex-shrink-0">
            <Sidebar />
          </aside>
          
          <MainContainer />
        </div>

        <footer className="border-t border-[#30363d] py-8 text-center text-xs text-[#8b949e] mt-auto bg-[#161b22]">
          <div className="max-w-[1700px] mx-auto px-6 sm:px-12 lg:px-16 xl:px-24 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="font-bold text-[#3fb950]">Appei YA</span>
              <span>© {new Date().getFullYear()} Peterpaul Emmanuel Akintoye</span>
            </div>
            <p>Built with React, TypeScript & SOLID Architecture • Green Edition</p>
          </div>
        </footer>

        {/* Dialog Modals */}
        <ProjectDetailModal />
        <ContactIssueDrawer />
      </div>
    </PortfolioProvider>
  );
};

export default App;
