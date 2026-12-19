import { Flower2, Flame, Hand, HeartHandshake, Moon, Sparkles } from 'lucide-react';
import { IMAGES } from './images.js';

/**
 * Treatment menu for the Services page and homepage previews.
 * Content is illustrative demo copy for the Verda concept brand.
 */
export const SERVICES = [
  {
    id: 'swedish-massage',
    name: 'Swedish Massage',
    tagline: 'The classic unwind',
    description:
      'Long, flowing strokes and gentle kneading that ease everyday tension and help the body settle into deep rest.',
    details:
      'Our most-requested ritual begins with a short consultation and a choice of warm botanical oil. Flowing Swedish techniques release surface tension, encourage circulation and quiet a busy mind, ideal after a demanding week or before a good night’s sleep.',
    benefits: ['Eases everyday muscle tension', 'Encourages healthy circulation', 'Promotes calm, restorative rest'],
    duration: '60 or 90 minutes',
    icon: HeartHandshake,
    image: IMAGES.swedish,
    imageAlt: 'A therapist gently massaging a guest’s shoulders in a candle-lit treatment room',
  },
  {
    id: 'deep-tissue-massage',
    name: 'Deep Tissue Massage',
    tagline: 'For stubborn tension',
    description:
      'Slow, focused pressure works into deeper layers of muscle to release knots, stiffness and postural strain.',
    details:
      'Where Swedish strokes soothe the surface, deep tissue goes deliberately deeper. Your therapist blends slow pressure with stretching techniques to address persistent lower-back, neck and shoulder tension, adjusting intensity throughout so the work stays therapeutic, never overwhelming.',
    benefits: ['Releases chronic knots and stiffness', 'Supports posture and mobility', 'Eases exercise-related soreness'],
    duration: '60 minutes',
    icon: Hand,
    image: IMAGES.deepTissue,
    imageAlt: 'A guest resting peacefully face-down with a folded towel during a treatment',
  },
  {
    id: 'hot-stone-therapy',
    name: 'Hot Stone Therapy',
    tagline: 'Warmth that melts tension',
    description:
      'Smooth heated basalt stones warm the body from within while skilled hands release tension along the back.',
    details:
      'Heated volcanic stones are placed along the spine and other key points, their warmth relaxing muscles before therapeutic massage begins. The result is a profoundly grounding ritual, especially comforting in cooler months or for guests who carry stress in their back and shoulders.',
    benefits: ['Deeply relaxes tight muscles', 'Grounding, warming sensation', 'Helps quiet a racing mind'],
    duration: '75 minutes',
    icon: Flame,
    image: IMAGES.hotStone,
    imageAlt: 'Smooth black hot stones arranged along a guest’s back during treatment',
  },
  {
    id: 'aromatherapy-ritual',
    name: 'Aromatherapy Ritual',
    tagline: 'Botanicals, chosen for you',
    description:
      'A bespoke blend of essential oils, selected with your therapist, woven through a slow full-body massage.',
    details:
      'Before your treatment you will choose from blends built around lavender, cedarwood, citrus and neroli. The oils are warmed and worked into the skin with unhurried massage strokes, pairing scent with touch to influence mood as much as muscle.',
    benefits: ['Personalised botanical blends', 'Supports mood and relaxation', 'Nourishes skin with warm oils'],
    duration: '75 minutes',
    icon: Flower2,
    image: IMAGES.aromatherapy,
    imageAlt: 'A guest in a spa robe relaxing during a shoulder massage, with lavender nearby',
  },
  {
    id: 'botanical-facial',
    name: 'Botanical Facial',
    tagline: 'Skin, gently restored',
    description:
      'A calm, hands-on facial using plant-based formulas to cleanse, nourish and revive a tired complexion.',
    details:
      'Your facial opens with a consultation about your skin today, not an idealised version of it. Gentle cleansing, a warm compress ritual, a botanical mask and facial massage follow, leaving skin calmer, softer and visibly more rested.',
    benefits: ['Gentle, plant-based formulas', 'Hydration and renewed glow', 'Relaxing facial massage included'],
    duration: '60 minutes',
    icon: Sparkles,
    image: IMAGES.facial,
    imageAlt: 'A guest enjoying a botanical facial mask treatment surrounded by candles',
  },
  {
    id: 'signature-rest-ritual',
    name: 'Signature Rest Ritual',
    tagline: 'Our defining experience',
    description:
      'A slow, layered ritual combining warm stones, aromatherapy oils and unhurried massage from head to toe.',
    details:
      'The Signature Rest Ritual is the treatment Verda was built around: a warm welcome, a bespoke oil blend, heated stones, and a full-body massage that never feels rushed. Afterwards, rest in our quiet lounge with herbal tea, no appointment in your diary, nothing to hurry back to.',
    benefits: ['Our most complete treatment', 'Warm stones + aromatherapy combined', 'Includes quiet-lounge rest time'],
    duration: '90 minutes',
    icon: Moon,
    image: IMAGES.signature,
    imageAlt: 'A guest in a robe receiving a hot-stone treatment beside the spa pool',
  },
];

export const FEATURED_SERVICE = SERVICES[2]; // Hot Stone Therapy
export const HOME_FEATURED = [SERVICES[0], SERVICES[2], SERVICES[3], SERVICES[4]];
