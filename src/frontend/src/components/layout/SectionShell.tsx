import { cn } from '@/lib/utils';

interface SectionShellProps {
  id?: string;
  children: React.ReactNode;
  variant?: 'default' | 'muted';
  className?: string;
}

export default function SectionShell({
  id,
  children,
  variant = 'default',
  className,
}: SectionShellProps) {
  return (
    <section
      id={id}
      className={cn(
        'scroll-mt-20',
        variant === 'muted' && 'bg-muted/30',
        className
      )}
    >
      <div className="container mx-auto px-4">
        {children}
      </div>
    </section>
  );
}
