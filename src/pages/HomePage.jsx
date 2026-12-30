import React, { useState } from 'react';
import SiteFooter from '../components/layout/SiteFooter';
import WorkspaceToolbar from '../components/layout/WorkspaceToolbar';
import WelcomeSection from '../components/home/WelcomeSection';
import WorkspaceStats from '../components/home/WorkspaceStats';
import Playground from '../components/playground/Playground';
import { starterCode } from '../data/starterCode';

export default function HomePage({ activeNav, onNotify }) {
  const [code, setCode] = useState(starterCode);

  return (
    <main id="home" className="main-content">
      <WorkspaceToolbar
        activeNav={activeNav}
        onHelp={() => onNotify('Edit the HTML, then select Run code to see your changes.')}
      />
      <WelcomeSection />
      <WorkspaceStats lineCount={code.split('\n').length} />
      <Playground code={code} onCodeChange={setCode} onNotify={onNotify} />
      <SiteFooter />
    </main>
  );
}
