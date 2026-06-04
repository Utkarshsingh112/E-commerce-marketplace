import { Product } from '../types';

/**
 * Normalizes and cleans up product image URLs to handle Platzi API quirks.
 * Falling back to picsum placeholders if images are invalid or throw load errors.
 * 
 * @param product The product object
 * @param imgError Whether an image loading error has occurred
 * @param size The desired width/height of the fallback picsum image
 */
export function getProductImageUrl(product: Product, imgError: boolean, size: number = 400): string {
  if (imgError || !product.images || product.images.length === 0) {
    return `https://picsum.photos/seed/${product.id}/${size}/${size}`;
  }

  let img = product.images[0];

  // Clean up Platzi API image quirks (sometimes returning stringified JSON arrays)
  if (img && img.startsWith('[')) {
    try {
      const parsed = JSON.parse(img);
      img = Array.isArray(parsed) ? parsed[0] : parsed;
    } catch {
      return `https://picsum.photos/seed/${product.id}/${size}/${size}`;
    }
  }

  if (!img || typeof img !== 'string' || !img.startsWith('http')) {
    return `https://picsum.photos/seed/${product.id}/${size}/${size}`;
  }

  return img;
}
