type PictureProps = {
  base: string;
  widths: number[];
  width: number;
  height: number;
  alt: string;
  sizes?: string;
  className?: string;
  imgClassName?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
};

/** Responsive AVIF/WebP image with explicit dimensions to prevent layout shift. */
export default function Picture({
  base,
  widths,
  width,
  height,
  alt,
  sizes = '100vw',
  className,
  imgClassName,
  loading = 'lazy',
  fetchPriority,
}: PictureProps) {
  const srcSet = (ext: string) => widths.map((w) => `/images/${base}-${w}.${ext} ${w}w`).join(', ');
  const largest = widths[widths.length - 1];
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={srcSet('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet('webp')} sizes={sizes} />
      <img
        src={`/images/${base}-${largest}.webp`}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
        className={imgClassName}
      />
    </picture>
  );
}
