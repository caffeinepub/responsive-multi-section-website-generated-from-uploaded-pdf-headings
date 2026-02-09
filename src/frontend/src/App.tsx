import { useEffect, useState } from 'react';
import Navbar from './components/navigation/Navbar';
import HomeSection from './components/sections/HomeSection';
import PdfSections from './components/sections/PdfSections';
import AiStylistSection from './components/sections/AiStylistSection';
import ContactSection from './components/sections/ContactSection';
import { parsePdfToSections } from './lib/pdf/parsePdfToSections';
import type { PdfSection } from './lib/pdf/parsePdfToSections';
import { Toaster } from './components/ui/sonner';

export default function App() {
  const [sections, setSections] = useState<PdfSection[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadPdf() {
      try {
        setIsLoading(true);
        const pdfSections = await parsePdfToSections('/assets/source/style ai.docx.pdf');
        setSections(pdfSections);
        setError(null);
      } catch (err) {
        console.error('Failed to load PDF:', err);
        setError('Failed to load content. Please refresh the page.');
      } finally {
        setIsLoading(false);
      }
    }

    loadPdf();
  }, []);

  const firstSectionAnchor = sections.length > 0 ? sections[0].anchorId : '';

  return (
    <div className="min-h-screen bg-background">
      <Navbar sections={sections} />
      <main>
        <HomeSection firstSectionAnchor={firstSectionAnchor} />
        {isLoading ? (
          <section className="py-24">
            <div className="container mx-auto px-4 text-center">
              <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent"></div>
              <p className="mt-4 text-muted-foreground">Loading content...</p>
            </div>
          </section>
        ) : error ? (
          <section className="py-24">
            <div className="container mx-auto px-4 text-center">
              <p className="text-destructive">{error}</p>
            </div>
          </section>
        ) : (
          <PdfSections sections={sections} />
        )}
        <AiStylistSection />
        <ContactSection />
      </main>
      <footer className="border-t bg-muted/30 py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} · Built with ❤️ using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== 'undefined' ? window.location.hostname : 'unknown-app'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
      <Toaster />
    </div>
  );
}
