interface BrandLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function BrandLogo({ variant = 'dark', className = '' }: BrandLogoProps) {
  const isLight = variant === 'light';
  const textColor = isLight ? 'text-white' : 'text-[#101010]';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="36"
          height="36"
          rx="10"
          fill={isLight ? '#FFCC00' : '#101010'}
        />
        <path
          d="M10 11.5C10 10.6716 10.6716 10 11.5 10H24.5C25.3284 10 26 10.6716 26 11.5V21C26 23.2091 24.2091 25 22 25H14C11.7909 25 10 23.2091 10 21V11.5Z"
          fill={isLight ? '#101010' : '#FFCC00'}
        />
        <rect
          x="12.5"
          y="13"
          width="11"
          height="4.5"
          rx="1.2"
          fill={isLight ? '#FFCC00' : '#101010'}
        />
        <circle cx="14" cy="21" r="1.6" fill={isLight ? '#FFCC00' : '#101010'} />
        <circle cx="22" cy="21" r="1.6" fill={isLight ? '#FFCC00' : '#101010'} />
      </svg>
      <span className={`text-[20px] font-extrabold tracking-[-0.03em] ${textColor}`}>
        EvideNow<span className="text-[#FFCC00]">.</span>
      </span>
    </span>
  );
}
