interface BrandLogoProps {
  size?: 'header' | 'footer';
}

export function BrandLogo({ size = 'header' }: BrandLogoProps) {
  const containerClass =
    size === 'header'
      ? 'h-12 w-[132px] sm:h-13 sm:w-[144px]'
      : 'h-14 w-[156px]';

  const imgClass =
    size === 'header'
      ? 'h-[132px] w-[132px] sm:h-[144px] sm:w-[144px]'
      : 'h-[156px] w-[156px]';

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden select-none ${containerClass}`}
    >
      <img
        src="/assets/aistudio/PRINCE_VICKKY_TECH_0f7cd40e.png"
        alt="PrinceVicky Tech official logo"
        className={`max-w-none -translate-y-[4%] object-contain mix-blend-multiply ${imgClass}`}
      />
    </span>
  );
}
