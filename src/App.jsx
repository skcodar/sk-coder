import React, { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import SiteHeader from './components/layout/SiteHeader';
import SiteFooter from './components/layout/SiteFooter';
import Toast from './components/common/Toast';
import useToast from './hooks/useToast';
import HomePage from './pages/HomePage';
import PlaygroundPage from './pages/PlaygroundPage';
import ProjectsPage from './pages/ProjectsPage';
import { starterCode } from './data/starterCode';

const pageTitles = {
  '/': 'SK Coder — Built for the web',
  '/playground': 'Playground — SK Coder',
  '/projects': 'My projects — SK Coder',
};

export default function App() {
  const [code, setCode] = useState(starterCode);
  const [previewCode, setPreviewCode] = useState(starterCode);
  const { message, notify } = useToast();
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = pageTitles[pathname] || pageTitles['/'];
  }, [pathname]);

  return (
    <div className="flex min-h-screen min-w-80 flex-col bg-slate-50 font-sans text-slate-900 antialiased">
      <SiteHeader />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/playground" element={<PlaygroundPage code={code} previewCode={previewCode} onCodeChange={setCode} onPreviewChange={setPreviewCode} onNotify={notify} />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <div className="mx-auto max-w-[1440px] w-full px-5 sm:px-8 lg:px-14 xl:px-16">
        <SiteFooter />
      </div>
      <Toast message={message} />
    </div>
  );
}
