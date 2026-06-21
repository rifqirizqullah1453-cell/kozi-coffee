import { useInView } from '@/hooks/useInView';

interface SectionHeaderProps {
  badge?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  centered?: boolean;
  mb?: string;
}

export function SectionHeader({
  badge,
  title,
  highlight,
  subtitle,
  centered = true,
  mb = 'mb-14',
}: SectionHeaderProps) {
  const { ref, isInView } = useInView(0.2);
  const align = centered ? 'text-center' : 'text-left';

  return (
    <div ref={ref} className={`${align} ${mb}`}>
      {badge && (
        <span
          className={`inline-block text-[#D84A3A] font-nunito font-bold text-[11px] tracking-[0.2em] uppercase mb-3 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          {badge}
        </span>
      )}
      <h2
        className={`font-fredoka font-semibold text-[#5A3A2B] text-3xl md:text-4xl lg:text-5xl leading-tight mb-4 transition-all duration-700 delay-100 ${
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        {title}
        {highlight && (
          <>
            {' '}
            <span className="text-[#D84A3A]">{highlight}</span>
          </>
        )}
      </h2>
      {subtitle && (
        <p
          className={`font-inter text-[#7A6B63] text-sm max-w-[450px] ${
            centered ? 'mx-auto' : ''
          } transition-all duration-700 delay-200 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
