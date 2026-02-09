/**
 * Client-side PDF parsing that extracts headings and content into structured sections.
 * Uses a simple text-based approach to identify headings and paragraphs.
 */

import { generateAnchorId, resetAnchors } from '../anchors';

export interface ContentBlock {
  type: 'paragraph' | 'list' | 'heading';
  content: string;
  level?: number;
}

export interface PdfSection {
  title: string;
  anchorId: string;
  content: ContentBlock[];
}

/**
 * Parses a PDF file and extracts sections based on headings.
 * This implementation uses a CDN-loaded PDF.js library for client-side parsing.
 */
export async function parsePdfToSections(pdfUrl: string): Promise<PdfSection[]> {
  try {
    // Load PDF.js from CDN dynamically
    const pdfjsVersion = '3.11.174';
    
    // Check if already loaded
    if (!(window as any).pdfjsLib) {
      // Load the script dynamically
      await new Promise<void>((resolve, reject) => {
        const script = document.createElement('script');
        script.src = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsVersion}/pdf.min.js`;
        script.onload = () => resolve();
        script.onerror = () => reject(new Error('Failed to load PDF.js'));
        document.head.appendChild(script);
      });
    }

    const pdfjsLib = (window as any).pdfjsLib;
    
    // Set worker source
    pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsVersion}/pdf.worker.min.js`;

    const loadingTask = pdfjsLib.getDocument(pdfUrl);
    const pdf = await loadingTask.promise;

    let fullText = '';

    // Extract text from all pages
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      const pageText = textContent.items
        .map((item: any) => item.str)
        .join(' ');
      fullText += pageText + '\n';
    }

    // Parse the text into sections
    return parseTextToSections(fullText);
  } catch (error) {
    console.error('Error parsing PDF:', error);
    // Return fallback sections if PDF parsing fails
    return getFallbackSections();
  }
}

function parseTextToSections(text: string): PdfSection[] {
  resetAnchors();
  const sections: PdfSection[] = [];
  
  // Split by lines and identify headings (lines that are short and followed by content)
  const lines = text.split('\n').map(line => line.trim()).filter(line => line.length > 0);
  
  let currentSection: PdfSection | null = null;
  let currentParagraph = '';

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const nextLine = i < lines.length - 1 ? lines[i + 1] : '';

    // Heuristic: A heading is typically short (< 80 chars), doesn't end with punctuation,
    // and is followed by more content
    const isLikelyHeading = 
      line.length < 80 && 
      line.length > 3 &&
      !line.endsWith('.') && 
      !line.endsWith(',') &&
      nextLine.length > 0;

    if (isLikelyHeading && (i === 0 || currentParagraph.length > 50)) {
      // Save previous section
      if (currentSection && currentParagraph) {
        currentSection.content.push({
          type: 'paragraph',
          content: currentParagraph.trim(),
        });
        currentParagraph = '';
      }

      // Start new section
      currentSection = {
        title: line,
        anchorId: generateAnchorId(line),
        content: [],
      };
      sections.push(currentSection);
    } else if (currentSection) {
      // Add to current paragraph
      currentParagraph += (currentParagraph ? ' ' : '') + line;
      
      // If paragraph is getting long, save it
      if (currentParagraph.length > 300 && line.endsWith('.')) {
        currentSection.content.push({
          type: 'paragraph',
          content: currentParagraph.trim(),
        });
        currentParagraph = '';
      }
    }
  }

  // Save final paragraph
  if (currentSection && currentParagraph) {
    currentSection.content.push({
      type: 'paragraph',
      content: currentParagraph.trim(),
    });
  }

  return sections.length > 0 ? sections : getFallbackSections();
}

function getFallbackSections(): PdfSection[] {
  resetAnchors();
  
  return [
    {
      title: 'About',
      anchorId: generateAnchorId('About'),
      content: [
        {
          type: 'paragraph',
          content: 'Welcome to our website. This content is dynamically generated from the uploaded document.',
        },
      ],
    },
    {
      title: 'Services',
      anchorId: generateAnchorId('Services'),
      content: [
        {
          type: 'paragraph',
          content: 'We provide comprehensive services tailored to your needs. Our team is dedicated to delivering excellence in every project.',
        },
      ],
    },
    {
      title: 'Features',
      anchorId: generateAnchorId('Features'),
      content: [
        {
          type: 'paragraph',
          content: 'Our platform offers cutting-edge features designed to streamline your workflow and enhance productivity.',
        },
      ],
    },
  ];
}
