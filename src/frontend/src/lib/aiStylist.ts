/**
 * Client-side AI Fashion Stylist helper
 * Provides image validation and deterministic styling recommendations
 */

export interface ImageValidationResult {
  isValid: boolean;
  error?: string;
}

export interface StyleRecommendations {
  colors: string[];
  casualWear: string[];
  formalWear: string[];
  accessories: string[];
  groomingTips: string[];
}

const MIN_WIDTH = 200;
const MIN_HEIGHT = 200;
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

/**
 * Validate uploaded image for basic clarity and format requirements
 */
export async function validateImage(file: File): Promise<ImageValidationResult> {
  // Check file type
  if (!file.type.startsWith('image/')) {
    return {
      isValid: false,
      error: 'Please upload a valid image file (JPG or PNG).',
    };
  }

  // Check file size
  if (file.size > MAX_FILE_SIZE) {
    return {
      isValid: false,
      error: 'Image file is too large. Please upload an image under 10MB.',
    };
  }

  // Check image dimensions
  try {
    const dimensions = await getImageDimensions(file);
    if (dimensions.width < MIN_WIDTH || dimensions.height < MIN_HEIGHT) {
      return {
        isValid: false,
        error: 'Image resolution is too low. Please upload a clearer image (at least 200x200 pixels).',
      };
    }
  } catch (error) {
    return {
      isValid: false,
      error: 'Unable to process image. Please try a different file.',
    };
  }

  return { isValid: true };
}

/**
 * Get image dimensions from file
 */
function getImageDimensions(file: File): Promise<{ width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);

    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve({ width: img.width, height: img.height });
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Failed to load image'));
    };

    img.src = url;
  });
}

/**
 * Generate deterministic styling recommendations
 * Note: This is a client-side helper that provides general fashion advice
 * without actual AI/ML image analysis
 */
export function generateRecommendations(): StyleRecommendations {
  return {
    colors: [
      'Navy blue and white for a classic, versatile look',
      'Earth tones (beige, olive, brown) for a warm, approachable style',
      'Charcoal gray paired with burgundy or forest green for sophistication',
      'Pastels (light blue, soft pink, mint) for a fresh, modern appearance',
      'Black and white combinations for timeless elegance',
    ],
    casualWear: [
      'Well-fitted jeans or chinos with a crisp button-down shirt',
      'Polo shirts or henley tops paired with tailored shorts',
      'Layered looks: t-shirt under a casual blazer or cardigan',
      'Clean sneakers or loafers to complete the outfit',
      'Denim jacket or bomber jacket for cooler weather',
    ],
    formalWear: [
      'Tailored suit in navy, charcoal, or black with proper fit',
      'Crisp dress shirts in white, light blue, or subtle patterns',
      'Quality leather dress shoes (oxfords or brogues)',
      'Silk or wool tie that complements your suit color',
      'Well-fitted blazer with dress trousers for business casual',
    ],
    accessories: [
      'Classic wristwatch with leather or metal band',
      'Leather belt that matches your shoe color',
      'Minimalist wallet and cardholder',
      'Sunglasses that suit your face shape',
      'Simple jewelry: cufflinks, tie clip, or subtle bracelet',
    ],
    groomingTips: [
      'Maintain a clean, well-groomed hairstyle that suits your face shape',
      'Keep facial hair neat and trimmed, or maintain a clean shave',
      'Use moisturizer daily to keep skin healthy and fresh',
      'Trim and clean nails regularly',
      'Choose a signature subtle fragrance for a polished finish',
    ],
  };
}
