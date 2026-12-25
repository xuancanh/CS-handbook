import { useEffect, useMemo } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { ThemeProvider } from '@/components/ThemeProvider';
import { buildSearchIndex } from '@/content/registry';
import { HomePage } from '@/pages/HomePage';
import { SubjectPage } from '@/pages/SubjectPage';
import { SectionPage } from '@/pages/SectionPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const searchEntries = useMemo(() => buildSearchIndex(), []);

  return (
    <ThemeProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomePage searchEntries={searchEntries} />} />
          <Route path="/:subjectId" element={<SubjectPage searchEntries={searchEntries} />} />
          <Route
            path="/:subjectId/:moduleId/:topicId/:sectionId"
            element={<SectionPage searchEntries={searchEntries} />}
          />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
