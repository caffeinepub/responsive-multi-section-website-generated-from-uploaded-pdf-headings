import { createElement } from 'react';
import SectionShell from '@/components/layout/SectionShell';
import type { PdfSection } from '@/lib/pdf/parsePdfToSections';

interface PdfSectionsProps {
  sections: PdfSection[];
}

export default function PdfSections({ sections }: PdfSectionsProps) {
  if (sections.length === 0) {
    return null;
  }

  return (
    <>
      {sections.map((section, index) => (
        <SectionShell
          key={section.anchorId}
          id={section.anchorId}
          variant={index % 2 === 0 ? 'default' : 'muted'}
          className="py-16 md:py-24"
        >
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 tracking-tight">
              {section.title}
            </h2>
            <div className="prose prose-lg dark:prose-invert max-w-none">
              {section.content.map((block, blockIndex) => {
                if (block.type === 'paragraph') {
                  return (
                    <p
                      key={blockIndex}
                      className="text-muted-foreground leading-relaxed mb-6"
                    >
                      {block.content}
                    </p>
                  );
                }
                if (block.type === 'heading' && block.level) {
                  const headingLevel = Math.min(block.level + 2, 6);
                  const headingTag = `h${headingLevel}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
                  return createElement(
                    headingTag,
                    {
                      key: blockIndex,
                      className: 'font-semibold mt-8 mb-4',
                    },
                    block.content
                  );
                }
                if (block.type === 'list') {
                  return (
                    <ul key={blockIndex} className="list-disc list-inside mb-6 space-y-2">
                      {block.content.split('\n').map((item, i) => (
                        <li key={i} className="text-muted-foreground">
                          {item}
                        </li>
                      ))}
                    </ul>
                  );
                }
                return null;
              })}
            </div>
          </div>
        </SectionShell>
      ))}
    </>
  );
}
