/** All wording on the website, in English and Tamil. */
export type Lang = 'en' | 'ta'
export type Text = Record<Lang, string>

const en = {
  nav: { products: 'Products', quality: 'Quality', order: 'Order', contact: 'Contact' },
  menuLabel: 'Main menu',
  languageLabel: 'Language',
  hero: {
    title: 'Cool drinks for your shop, made in Bungalow Surandai',
    intro:
      'Onyx Beverages makes Twins Goli soda, Paneer soda, Mango juice and Lemon, and supplies them to shops in villages and small towns.',
    order: 'Place an order',
    call: 'Call us',
    picture: 'Bottles of Twins Lemon, Paneer, Goli soda and Mango juice',
  },
  products: {
    title: 'Our drinks',
    add: 'Add to order',
    added: 'In your order',
    more: 'Looking for another drink? Ask us on the phone about what else is available.',
  },
  quality: {
    title: 'Made with care, to Indian food safety standards',
    points: [
      { title: 'Our own facility', text: 'Every drink is made in a facility dedicated to beverages.' },
      { title: 'Food safety first', text: 'We follow Indian food safety standards as we make our drinks.' },
      { title: 'Fully certified', text: 'We hold all the certifications for making and selling our drinks.' },
    ],
    licence: 'FSSAI licence number',
  },
  order: {
    title: 'Order in one message',
    intro: 'Choose your drinks, add your shop details and send. We will call you back to confirm the price and delivery.',
    drinks: 'How many crates?',
    unit: 'crates',
    less: 'One crate less',
    moreCrates: 'One crate more',
    shop: 'Shop name',
    place: 'Village or town',
    phone: 'Your mobile number',
    notes: 'Anything else, such as goli soda colours? (optional)',
    whatsapp: 'Send on WhatsApp',
    sms: 'Send by SMS',
    email: 'Send by email',
    errors: {
      items: 'Choose at least one crate.',
      shop: 'Enter your shop name.',
      place: 'Enter your village or town.',
      phone: 'Enter a 10-digit mobile number.',
    },
    opened: 'Your order is ready in the app that opened. Press send there to finish.',
    prefer: 'Prefer to talk? Call',
    cratesPicture: 'A stack of yellow Onyx Beverages crates',
    message: { heading: 'New order for Onyx Beverages', phone: 'Mobile', notes: 'Notes' },
  },
  contact: {
    title: 'Talk to us',
    call: 'Call',
    whatsapp: 'WhatsApp',
    email: 'Email',
    address: 'Address',
    map: 'Open in Google Maps',
    mapTitle: 'Map showing where Onyx Beverages is',
  },
}

export type Dictionary = typeof en

const ta: Dictionary = {
  nav: { products: 'பானங்கள்', quality: 'தரம்', order: 'ஆர்டர்', contact: 'தொடர்பு' },
  menuLabel: 'முதன்மைப் பட்டி',
  languageLabel: 'மொழி',
  hero: {
    title: 'உங்கள் கடைக்குக் குளிர்பானங்கள், பங்களா சுரண்டையிலிருந்து',
    intro:
      'ட்வின்ஸ் கோலி சோடா, பன்னீர் சோடா, மாம்பழ ஜூஸ், லெமன் ஆகியவற்றைத் தயாரித்து, கிராமங்களிலும் சிறு நகரங்களிலும் உள்ள கடைகளுக்கு ஓனிக்ஸ் பெவரேஜஸ் வழங்குகிறது.',
    order: 'ஆர்டர் செய்யுங்கள்',
    call: 'அழையுங்கள்',
    picture: 'ட்வின்ஸ் லெமன், பன்னீர், கோலி சோடா, மாம்பழ ஜூஸ் பாட்டில்கள்',
  },
  products: {
    title: 'எங்கள் பானங்கள்',
    add: 'ஆர்டரில் சேர்',
    added: 'ஆர்டரில் உள்ளது',
    more: 'வேறு பானம் வேண்டுமா? என்னென்ன கிடைக்கும் என்று எங்களை அழைத்துக் கேளுங்கள்.',
  },
  quality: {
    title: 'இந்திய உணவுப் பாதுகாப்புத் தரத்தின்படி, அக்கறையுடன் தயாரிக்கிறோம்',
    points: [
      { title: 'சொந்த தயாரிப்புக் கூடம்', text: 'பானங்களுக்கென்றே அமைக்கப்பட்ட கூடத்தில் ஒவ்வொரு பானமும் தயாராகிறது.' },
      { title: 'உணவுப் பாதுகாப்பே முதன்மை', text: 'தயாரிப்பில் இந்திய உணவுப் பாதுகாப்புத் தரங்களைப் பின்பற்றுகிறோம்.' },
      { title: 'முழுச் சான்றிதழ்கள்', text: 'பானங்களைத் தயாரித்து விற்பதற்கான அனைத்துச் சான்றிதழ்களும் எங்களிடம் உள்ளன.' },
    ],
    licence: 'FSSAI உரிம எண்',
  },
  order: {
    title: 'ஒரே செய்தியில் ஆர்டர் செய்யுங்கள்',
    intro: 'பானங்களைத் தேர்ந்தெடுத்து, கடை விவரங்களை நிரப்பி அனுப்புங்கள். விலையையும் விநியோகத்தையும் உறுதிசெய்ய நாங்கள் உங்களை அழைப்போம்.',
    drinks: 'எத்தனை பெட்டிகள்?',
    unit: 'பெட்டி',
    less: 'ஒரு பெட்டி குறைக்க',
    moreCrates: 'ஒரு பெட்டி கூட்ட',
    shop: 'கடையின் பெயர்',
    place: 'ஊர்',
    phone: 'உங்கள் மொபைல் எண்',
    notes: 'கோலி சோடா நிறம் போன்ற வேறு விவரங்கள் (விருப்பம்)',
    whatsapp: 'WhatsApp-இல் அனுப்பு',
    sms: 'SMS அனுப்பு',
    email: 'மின்னஞ்சல் அனுப்பு',
    errors: {
      items: 'குறைந்தது ஒரு பெட்டியைத் தேர்ந்தெடுங்கள்.',
      shop: 'கடையின் பெயரை எழுதுங்கள்.',
      place: 'உங்கள் ஊரின் பெயரை எழுதுங்கள்.',
      phone: '10 இலக்க மொபைல் எண்ணை எழுதுங்கள்.',
    },
    opened: 'திறந்த செயலியில் உங்கள் ஆர்டர் தயாராக உள்ளது. அங்கே அனுப்பு பொத்தானை அழுத்துங்கள்.',
    prefer: 'பேச விரும்புகிறீர்களா? அழையுங்கள்:',
    cratesPicture: 'அடுக்கி வைக்கப்பட்ட மஞ்சள் நிற ஓனிக்ஸ் பெவரேஜஸ் பெட்டிகள்',
    message: { heading: 'ஓனிக்ஸ் பெவரேஜஸ் - புதிய ஆர்டர்', phone: 'மொபைல்', notes: 'குறிப்பு' },
  },
  contact: {
    title: 'எங்களைத் தொடர்புகொள்ளுங்கள்',
    call: 'அழைக்க',
    whatsapp: 'WhatsApp',
    email: 'மின்னஞ்சல்',
    address: 'முகவரி',
    map: 'Google Maps-இல் திறக்க',
    mapTitle: 'ஓனிக்ஸ் பெவரேஜஸ் இருக்கும் இடத்தைக் காட்டும் வரைபடம்',
  },
}

export const dictionaries: Record<Lang, Dictionary> = { en, ta }
