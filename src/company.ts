/**
 * Business details and product list. Edit this file to update the website.
 */
import crates from './assets/crates.webp'
import goliBlue from './assets/goli-blue.webp'
import goliClear from './assets/goli-clear.webp'
import goliRed from './assets/goli-red.webp'
import goliWhite from './assets/goli-white.webp'
import goliYellow from './assets/goli-yellow.webp'
import lemonRed from './assets/lemon-red.webp'
import lemon from './assets/lemon.webp'
import mangoSmall from './assets/mango-small.webp'
import mango from './assets/mango.webp'
import paneer from './assets/paneer.webp'
import special from './assets/special.webp'
import type { Text } from './i18n'

export interface Product {
  /** A short unique name, used only in the code. */
  id: string
  name: Text
  description: Text
  /** Photos with the background removed. They stand side by side on the card. */
  images: string[]
  /** Background colour of the card. */
  color: string
}

export const company = {
  name: { en: 'Onyx Beverages', ta: 'ஓனிக்ஸ் பெவரேஜஸ்' } satisfies Text,
  place: { en: 'Bungalow Surandai', ta: 'பங்களா சுரண்டை' } satisfies Text,
  state: { en: 'Tamil Nadu 627859', ta: 'தமிழ்நாடு 627859' } satisfies Text,

  /** The Google Maps "Share" link of the business. */
  mapLink: 'https://maps.app.goo.gl/APRMTHp5QEk537Xd8',
  /** What to search for in the map on the page: the name and address on Google Maps. */
  mapPlace: 'Onyx Foods And Beverages, XC8R+2PF, Bungalow Surandai, Tamil Nadu 627859',

  /** Digits only, with country code. The first number is shown first. */
  phones: ['918807290169', '917200090169'],
  /** The number that receives WhatsApp and SMS orders. */
  orderNumber: '918807290169',

  /** Add an address to show the "Send by email" button and the email contact. */
  email: '',
  /** Add the 14-digit FSSAI licence number to show it on the website. */
  fssaiLicence: '',
}

export const products: Product[] = [
  {
    id: 'goli',
    name: { en: 'Twins Goli soda', ta: 'ட்வின்ஸ் கோலி சோடா' },
    description: {
      en: 'Fizzy goli soda in the familiar pinched-neck bottle. Five colours, 275 ml each.',
      ta: 'பழகிய கோலி சோடா வடிவ பாட்டிலில் பொங்கும் சோடா. ஐந்து நிறங்களில், ஒவ்வொன்றும் 275 மி.லி.',
    },
    images: [goliYellow, goliRed, goliBlue, goliClear, goliWhite],
    color: '#c9ebe7',
  },
  {
    id: 'paneer',
    name: { en: 'Twins Paneer soda', ta: 'ட்வின்ஸ் பன்னீர் சோடா' },
    description: {
      en: 'Sweet, fizzy soda with the rose flavour that Tamil Nadu grew up with.',
      ta: 'தமிழ்நாட்டின் மனம் கவர்ந்த ரோஜா மணத்துடன் கூடிய இனிப்பான சோடா.',
    },
    images: [paneer],
    color: '#ffc4d0',
  },
  {
    id: 'mango',
    name: { en: 'Twins Mango juice', ta: 'ட்வின்ஸ் மாம்பழ ஜூஸ்' },
    description: {
      en: 'A sweet mango drink for all ages, in small and tall bottles. Serve it well chilled.',
      ta: 'அனைத்து வயதினரும் விரும்பும் இனிப்பான மாம்பழ பானம். சிறிய, பெரிய பாட்டில்களில். குளிரவைத்துப் பருகுங்கள்.',
    },
    images: [mangoSmall, mango],
    color: '#ffdc7a',
  },
  {
    id: 'lemon',
    name: { en: 'Twins Lemon', ta: 'ட்வின்ஸ் லெமன்' },
    description: {
      en: 'A refreshing lemon drink in a 275 ml bottle. Available in clear and red.',
      ta: 'புத்துணர்ச்சி தரும் எலுமிச்சை பானம், 275 மி.லி. பாட்டிலில். வெள்ளை, சிவப்பு நிறங்களில் கிடைக்கும்.',
    },
    images: [lemon, lemonRed],
    color: '#e6efa0',
  },
  {
    id: 'special',
    name: { en: 'Twins Special', ta: 'ட்வின்ஸ் ஸ்பெஷல்' },
    description: {
      en: 'Our golden Twins Special, in a 275 ml bottle.',
      ta: 'பொன்னிறமான எங்கள் ட்வின்ஸ் ஸ்பெஷல், 275 மி.லி. பாட்டிலில்.',
    },
    images: [special],
    color: '#ffd0a6',
  },
]

/** Bottles in the picture at the top of the page, from left to right. */
export const heroImages = [lemon, paneer, goliBlue, mango, goliRed]

/** Picture beside the order form. */
export const cratesImage = crates
