import { IMAGE_SIZE, productImage, shotVariant } from '@/lib/imagery';

/* صورة المنتج. alt دايمًا بالعربي وبيوصف الحاجة اللي في الصورة. */
export default function ProductShot({ category, slug, alt, priority }) {
  return (
    <img
      className="pshot"
      src={productImage(category)}
      alt={alt}
      width={IMAGE_SIZE}
      height={IMAGE_SIZE}
      data-v={shotVariant(slug)}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
    />
  );
}
