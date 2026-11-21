/**
 * Client-Side Image Compression Engine for Zaayka (zaayka.in)
 * Uses native HTML5 Canvas API to compress uploaded recipe photos down to 40KB–80KB WebP
 * Zero external dependencies, pure browser-native, mobile & desktop optimized.
 */

export function formatBytes(bytes, decimals = 1) {
  if (!bytes || bytes === 0) return '0 KB';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

/**
 * Compresses an image file down to max 1000px width/height and ~40-80KB WebP (fallback JPEG)
 * @param {File|Blob} file - The original uploaded file
 * @param {Object} options - Config options
 * @param {number} [options.maxWidth=1000] - Max width
 * @param {number} [options.maxHeight=1000] - Max height
 * @param {number} [options.quality=0.72] - Quality factor (0 to 1)
 * @returns {Promise<{file: File, dataUrl: string, originalSize: number, compressedSize: number, originalSizeFormatted: string, compressedSizeFormatted: string, savingsPercent: number}>}
 */
export async function compressImageToWebP(file, { maxWidth = 1000, maxHeight = 1000, quality = 0.72 } = {}) {
  if (!file) throw new Error('No file provided for compression');

  const originalSize = file.size;

  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      const img = new Image();

      img.onload = () => {
        let width = img.width;
        let height = img.height;

        // Calculate aspect-ratio-preserving dimensions
        if (width > height) {
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        // Draw to offscreen canvas
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas 2D context not available'));
          return;
        }

        // Smooth rendering
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, width, height);

        // Attempt WebP export, test browser support
        const exportType = 'image/webp';
        
        canvas.toBlob(
          (blob) => {
            if (!blob) {
              // Fallback to JPEG if WebP blob creation failed
              canvas.toBlob(
                (fallbackBlob) => {
                  if (!fallbackBlob) {
                    reject(new Error('Image compression failed'));
                    return;
                  }
                  finalize(fallbackBlob, 'image/jpeg');
                },
                'image/jpeg',
                quality
              );
              return;
            }
            finalize(blob, exportType);
          },
          exportType,
          quality
        );

        function finalize(compressedBlob, mimeType) {
          const extension = mimeType === 'image/webp' ? 'webp' : 'jpg';
          const originalName = file.name ? file.name.replace(/\.[^/.]+$/, '') : 'compressed-recipe-photo';
          const compressedFile = new File([compressedBlob], `${originalName}.${extension}`, {
            type: mimeType,
            lastModified: Date.now()
          });

          const dataUrl = canvas.toDataURL(mimeType, quality);
          const compressedSize = compressedBlob.size;
          const savingsPercent = Math.max(0, Math.round(((originalSize - compressedSize) / originalSize) * 100));

          resolve({
            file: compressedFile,
            blob: compressedBlob,
            dataUrl,
            originalSize,
            compressedSize,
            originalSizeFormatted: formatBytes(originalSize),
            compressedSizeFormatted: formatBytes(compressedSize),
            savingsPercent
          });
        }
      };

      img.onerror = (err) => {
        reject(new Error('Failed to load image for compression'));
      };

      img.src = e.target.result;
    };

    reader.onerror = (err) => {
      reject(new Error('Failed to read image file'));
    };

    reader.readAsDataURL(file);
  });
}
