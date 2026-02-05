 import bridalCurtain from '@/assets/bridal-curtain.jpg';
 import bridalBlanket from '@/assets/bridal-blanket.jpg';
 import pillowSet from '@/assets/pillow-set.jpg';
 import bridalDress from '@/assets/bridal-dress.jpg';
 import schoolCurtain from '@/assets/school-curtain.jpg';
 import pillowCover from '@/assets/pillow-cover.jpg';
 import quiltedBlanket from '@/assets/quilted-blanket.jpg';
 import decorationSet from '@/assets/decoration-set.jpg';
 
 export const productImages: Record<string, string> = {
   'bridal-curtain': bridalCurtain,
   'bridal-blanket': bridalBlanket,
   'pillow-set': pillowSet,
   'bridal-dress': bridalDress,
   'school-curtain': schoolCurtain,
   'pillow-cover': pillowCover,
   'quilted-blanket': quiltedBlanket,
   'decoration-set': decorationSet,
 };
 
 export function getProductImage(imageKey: string): string {
   return productImages[imageKey] || '/placeholder.svg';
 }