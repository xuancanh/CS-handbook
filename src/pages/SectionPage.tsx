import { Link, useParams } from 'react-router-dom';
import { AppShell } from '@/components/AppShell';
import { DeckViewer } from '@/components/DeckViewer';
import { findSectionRoute, getFlatReadySections } from '@/content/registry';
import type { SearchEntry } from '@/types/content';

export function SectionPage({ searchEntries }: { searchEntries: SearchEntry[] }) {
  const { subjectId, moduleId, topicId, sectionId } = useParams();
  const match =
    subjectId && moduleId && topicId && sectionId
      ? findSectionRoute(subjectId, moduleId, topicId, sectionId)
      : null;

  if (!match) {
    return (
      <AppShell searchEntries={searchEntries} breadcrumbs={[{ label: 'Section Not Found' }]}>
        <div className="page-container">
          <h1>Section not found</h1>
          <Link to="/" className="step-btn">
            Back to Subjects
          </Link>
        </div>
      </AppShell>
    );
  }

  const { subject, module, topic, section } = match;
  const flat = getFlatReadySections(subject);
  const currentPath = `/${subject.id}/${module.id}/${topic.id}/${section.id}`;
  const currentIdx = flat.findIndex((item) => item.path === currentPath);
  const prevItem = currentIdx > 0 ? flat[currentIdx - 1] : undefined;
  const nextItem = currentIdx >= 0 && currentIdx < flat.length - 1 ? flat[currentIdx + 1] : undefined;

  return (
    <AppShell
      searchEntries={searchEntries}
      breadcrumbs={[
        { label: subject.shortTitle, to: `/${subject.id}` },
        { label: `Ch ${module.number}: ${module.title}`, to: `/${subject.id}` },
        { label: `§${section.number} ${section.title}` },
      ]}
    >
      <DeckViewer
        key={currentPath}
        subject={subject}
        module={module}
        topic={topic}
        section={section}
        sectionMeta={{
          path: currentPath,
          subjectTitle: subject.shortTitle,
          sectionNumber: section.number,
          sectionTitle: section.title,
        }}
        prevSection={
          prevItem
            ? {
                label: `§${prevItem.section.number} ${prevItem.section.title}`,
                sublabel: `Ch ${prevItem.module.number} · ${prevItem.topic.title}`,
                to: prevItem.path,
              }
            : undefined
        }
        nextSection={
          nextItem
            ? {
                label: `§${nextItem.section.number} ${nextItem.section.title}`,
                sublabel: `Ch ${nextItem.module.number} · ${nextItem.topic.title}`,
                to: nextItem.path,
              }
            : undefined
        }
      />
    </AppShell>
  );
}
