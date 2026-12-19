import { IMAGES } from './images.js';

/**
 * Fictional demo team profiles for the Verda concept brand.
 * Portraits are transparent-cutout photographs stored locally.
 */
export const TEAM = [
  {
    id: 'amara-linden',
    name: 'Amara Linden',
    role: 'Founder · Lead Therapist',
    image: IMAGES.teamOne,
    imageAlt: 'Amara Linden, founder and lead therapist at Verda, smiling in a white therapist coat',
    bio: 'Amara founded Verda after a decade working in resort spas, convinced that real restoration needs time, quiet and unhurried attention. She leads our treatment philosophy and still treats guests personally every week.',
    expertise: ['Restorative massage', 'Signature rituals', 'Treatment design'],
  },
  {
    id: 'sofia-reyes',
    name: 'Sofia Reyes',
    role: 'Senior Massage Therapist',
    image: IMAGES.teamTwo,
    imageAlt: 'Sofia Reyes, senior massage therapist at Verda, smiling with her arms folded',
    bio: 'Sofia specialises in the deeper, slower work, deep tissue, postural tension and the kind of shoulder-and-back stiffness that desk work leaves behind. Guests describe her pressure as “exactly right, every time”.',
    expertise: ['Deep tissue therapy', 'Posture & mobility', 'Sports recovery'],
  },
  {
    id: 'grace-okafor',
    name: 'Grace Okafor',
    role: 'Skin & Facial Specialist',
    image: IMAGES.teamThree,
    imageAlt: 'Grace Okafor, skin and facial specialist at Verda, smiling with her arms folded',
    bio: 'Grace leads our botanical facial ritual. Her approach pairs calm, methodical hands-on care with honest, jargon-free guidance about your skin, no ten-step routines, just gentle formulas and consistency.',
    expertise: ['Botanical facials', 'Skin consultation', 'Calming rituals'],
  },
];
