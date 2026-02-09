import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { scrollToAnchor } from '@/lib/scroll';
import SectionShell from '@/components/layout/SectionShell';

interface HomeSectionProps {
  firstSectionAnchor: string;
}

export default function HomeSection({ firstSectionAnchor }: HomeSectionProps) {
  return (
    <SectionShell id="home" className="pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="text-center max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
          Welcome to{' '}
          <span className="bg-gradient-to-r from-primary via-chart-1 to-chart-2 bg-clip-text text-transparent">
            StyleAI
          </span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
          Discover comprehensive insights and information crafted to help you understand our services, 
          features, and approach to excellence.
        </p>
        {firstSectionAnchor && (
          <Button
            size="lg"
            onClick={() => scrollToAnchor(firstSectionAnchor)}
            className="group"
          >
            Explore Content
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Button>
        )}
      </div>
    </SectionShell>
  );
}
