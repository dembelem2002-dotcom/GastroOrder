// Helper functions for image optimization

export const getOptimizedImageUrl = (originalPath: string, size: 'small' | 'medium' | 'large' = 'medium') => {
  if (!originalPath) return '';
  
  const basePath = originalPath.replace(/\.[^/.]+$/, '');
  const extension = originalPath.split('.').pop()?.toLowerCase();
  
  const sizeMap = {
    small: '_400',
    medium: '_800', 
    large: '_1200'
  };
  
  // Try AVIF first, then WebP, then original format
  const formats = ['avif', 'webp', extension];
  const sizeKey = sizeMap[size];
  
  for (const format of formats) {
    try {
      return `/images/${basePath}${sizeKey}.${format}`;
    } catch {
      continue;
    }
  }
  
  return originalPath;
};

export const generateImageSrcSet = (originalPath: string) => {
  if (!originalPath) return '';
  
  const basePath = originalPath.replace(/\.[^/.]+$/, '');
  
  return [
    `${basePath}_400.avif 400w`,
    `${basePath}_800.avif 800w`, 
    `${basePath}_1200.avif 1200w`
  ].join(', ');
};

export const getImagePlaceholder = (width: number, height: number) => {
  // Generate a simple SVG placeholder
  return `data:image/svg+xml;base64,${btoa(`
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#f3f4f6"/>
      <text x="50%" y="50%" text-anchor="middle" dy=".3em" fill="#9ca3af" font-family="Arial, sans-serif" font-size="14">
        Loading...
      </text>
    </svg>
  `)}`;
};