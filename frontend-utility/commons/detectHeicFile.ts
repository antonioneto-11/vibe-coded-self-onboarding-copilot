/**
 * Utility for detecting HEIC/HEIF image files using multiple detection methods.
 * This is necessary because some operating systems don't properly set MIME types for HEIC/HEIF files.
 */

/**
 * Detects HEIC/HEIF files by examining their binary signature (magic numbers).
 * HEIC files follow the ISO Base Media File Format and contain specific type identifiers.
 *
 * @param file - The file to check
 * @returns Promise that resolves to true if the file appears to be HEIC/HEIF
 */
const detectHeicBySignature = async (file: File): Promise<boolean> => {
  return new Promise(resolve => {
    const reader = new FileReader();

    reader.onload = e => {
      try {
        const arrayBuffer = e.target?.result as ArrayBuffer;
        if (!arrayBuffer || arrayBuffer.byteLength < 32) {
          resolve(false);
        }

        // Check 'ftyp' at correct offset (bytes 4-7)
        const ftypOffset = 4;
        if (arrayBuffer.byteLength < ftypOffset + 4) {
          resolve(false);
          return;
        }

        const ftypBytes = new Uint8Array(
          arrayBuffer.slice(ftypOffset, ftypOffset + 4)
        );
        const isFtyp = ftypBytes.every(
          (byte, i) => byte === [0x66, 0x74, 0x79, 0x70][i]
        );

        if (!isFtyp) {
          resolve(false);
          return;
        }

        // Check brand at bytes 8-11
        const brandOffset = 8;
        if (arrayBuffer.byteLength < brandOffset + 4) {
          resolve(false);
          return;
        }

        const brandBytes = new Uint8Array(
          arrayBuffer.slice(brandOffset, brandOffset + 4)
        );

        // Check for HEIC/HEIF brand identifiers
        const heicBrands = [
          [0x68, 0x65, 0x69, 0x63], // 'heic' - High Efficiency Image Container
          [0x68, 0x65, 0x69, 0x66], // 'heif' - High Efficiency Image Format
          [0x6d, 0x69, 0x66, 0x31], // 'mif1' - Media File Format version 1
          [0x68, 0x65, 0x69, 0x78], // 'heix' - HEIC with extended features
          [0x68, 0x65, 0x76, 0x31], // 'hev1' - HEVC brand
          [0x68, 0x76, 0x63, 0x31], // 'hvc1' - HEVC brand alternative
        ];

        const isHeic = heicBrands.some(brand =>
          brandBytes.every((byte, i) => byte === brand[i])
        );

        resolve(isHeic);
      } catch (error) {
        console.warn('Error reading file signature:', error);
        resolve(false);
      }
    };

    reader.onerror = () => {
      console.warn('FileReader error while checking file signature');
      resolve(false);
    };

    // Read the first 32 bytes to check file signature
    reader.readAsArrayBuffer(file.slice(0, 32));
  });
};

/**
 * Detects HEIC/HEIF files by checking the file extension.
 * This is often more reliable than MIME type detection on some operating systems.
 *
 * @param file - The file to check
 * @returns true if the file has a HEIC/HEIF extension
 */
const detectHeicByExtension = (file: File): boolean => {
  const fileName = file.name.toLowerCase();
  return fileName.endsWith('.heic') || fileName.endsWith('.heif');
};

/**
 * Detects HEIC/HEIF files by checking the MIME type.
 * Note: This may not be reliable on all operating systems.
 *
 * @param file - The file to check
 * @returns true if the file has a HEIC/HEIF MIME type
 */
const detectHeicByMimeType = (file: File): boolean => {
  const mimeType = file.type.toLowerCase();
  const acceptedTypes = ['image/heic', 'image/heif', 'image/heic-sequence'];
  return acceptedTypes.includes(mimeType);
};

/**
 * Comprehensive HEIC/HEIF file detection using multiple methods.
 * Uses a three-step approach:
 * 1. Check MIME type (fastest)
 * 2. Check file extension (most reliable for misidentified files)
 * 3. Check file signature/magic numbers (most thorough)
 *
 * @param file - The file to check
 * @returns Promise that resolves to true if the file is detected as HEIC/HEIF
 */
export const detectHeicFile = async (file: File): Promise<boolean> => {
  if (detectHeicByMimeType(file)) {
    return true;
  }

  // Step 2: Check file extension (covers cases where MIME type is not set)
  if (detectHeicByExtension(file)) {
    return true;
  }

  try {
    return await detectHeicBySignature(file);
  } catch (error) {
    console.warn('Failed to detect HEIC by signature:', error);
    return false;
  }
};

/**
 * Convenience function to determine if a file needs HEIC to JPEG conversion.
 * This is the main function that should be used throughout the application.
 *
 * @param file - The file to check
 * @returns Promise that resolves to true if the file needs conversion from HEIC to JPEG
 */
export const needsHeicConversion = async (file: File): Promise<boolean> => {
  return detectHeicFile(file);
};
