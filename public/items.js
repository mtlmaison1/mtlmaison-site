/* MtlMaison pieces shown on the website.
   One entry per piece. Newest first.
   cat: tops | bottoms | jackets | purses | shoes | accessories
   sub (accessories only): watches | belts | jewelry | wallets | sunglasses
   status: 'out' (optional) = not in stock. The site shows "Sold out · we can order it for you" and the piece can still be added to the cart as a special order.
   photos: files in assets/items/, first one is the cover. Add as many as you want (front, back, details, label...). Leave [] to show empty photo frames.
   gender: 'women' | 'men' | 'unisex' (optional) = who the piece is for. Leave it out to show it under both Women and Men.
   classic: true (optional) = shows in the Classics drawer and page (your most popular pieces).
   sale: true (optional) = shows in the Sale drawer and page, with a Sale badge.
   level: price hint shown as a tag: 1 = $ (lower range), 2 = $$ (middle), 3 = $$$ (higher). Leave it out to show no tag. Your own price range for each level stays private.
   included: what comes with the piece, e.g. ['Dust bag', 'Original box', 'Receipt']. Leave it out to show "Ask us what comes with this piece".

   THE ENTRIES BELOW ARE SAMPLES FOR THE PREVIEW. Replace them with real pieces before launch. */
window.MM_ITEMS = [
  { id: 'MM-0001', gender: 'women', level: 2, included: ['[Garment bag]'], brand: '[Brand]', name: 'Silk shirt', cat: 'tops', size: 'M', condition: '[Condition]', details: '[Colour · Material · Measurements]', isNew: true, photos: [] },
  { id: 'MM-0002', gender: 'women', classic: true, level: 3, brand: '[Brand]', name: 'Wool coat', cat: 'jackets', size: 'L', condition: '[Condition]', details: '[Colour · Material · Measurements]', isNew: true, photos: [] },
  { id: 'MM-0003', gender: 'women', classic: true, level: 3, included: ['[Dust bag]', '[Original box]', '[Strap]'], brand: '[Brand]', name: 'Leather handbag', cat: 'purses', size: 'One size', condition: '[Condition]', details: '[Colour · Material · Measurements]', isNew: true, photos: [] },
  { id: 'MM-0004', gender: 'men', level: 2, included: ['[Box]', '[Extra laces]'], brand: '[Brand]', name: 'Leather sneakers', cat: 'shoes', size: '9', condition: '[Condition]', details: '[Colour · Material · Measurements]', isNew: false, status: 'out', photos: [] },
  { id: 'MM-0005', classic: true, level: 3, included: ['[Box]', '[Warranty card]', '[Extra links]'], brand: '[Brand]', name: 'Watch', cat: 'accessories', sub: 'watches', size: 'One size', condition: '[Condition]', details: '[Colour · Material · Measurements]', isNew: true, photos: [] },
  { id: 'MM-0006', gender: 'men', sale: true, level: 2, brand: '[Brand]', name: 'Tailored trousers', cat: 'bottoms', size: 'M', condition: '[Condition]', details: '[Colour · Material · Measurements]', isNew: false, photos: [] },
  { id: 'MM-0007', gender: 'women', level: 2, brand: '[Brand]', name: 'Crossbody bag', cat: 'purses', size: 'One size', condition: '[Condition]', details: '[Colour · Material · Measurements]', isNew: false, photos: [] },
  { id: 'MM-0008', level: 1, brand: '[Brand]', name: 'Sunglasses', cat: 'accessories', sub: 'sunglasses', size: 'One size', condition: '[Condition]', details: '[Colour · Material · Measurements]', isNew: false, photos: [] },
  { id: 'MM-0009', gender: 'women', sale: true, level: 1, brand: '[Brand]', name: 'Knit sweater', cat: 'tops', size: 'S', condition: '[Condition]', details: '[Colour · Material · Measurements]', isNew: false, photos: [] },
  { id: 'MM-0010', gender: 'men', level: 3, brand: '[Brand]', name: 'Puffer jacket', cat: 'jackets', size: 'M', condition: '[Condition]', details: '[Colour · Material · Measurements]', isNew: false, photos: [] },
  { id: 'MM-0011', gender: 'women', level: 1, brand: '[Brand]', name: 'Denim jeans', cat: 'bottoms', size: 'S', condition: '[Condition]', details: '[Colour · Material · Measurements]', isNew: false, photos: [] },
  { id: 'MM-0012', gender: 'women', classic: true, level: 2, brand: '[Brand]', name: 'Ankle boots', cat: 'shoes', size: '8', condition: '[Condition]', details: '[Colour · Material · Measurements]', isNew: false, photos: [] },
  { id: 'MM-0013', sale: true, level: 1, brand: '[Brand]', name: 'Leather belt', cat: 'accessories', sub: 'belts', size: 'M', condition: '[Condition]', details: '[Colour · Material · Measurements]', isNew: false, photos: [] },
  { id: 'MM-0014', level: 2, brand: '[Brand]', name: 'Chain necklace', cat: 'accessories', sub: 'jewelry', size: 'One size', condition: '[Condition]', details: '[Colour · Material · Measurements]', isNew: false, photos: [] },
  { id: 'MM-0015', level: 1, brand: '[Brand]', name: 'Leather wallet', cat: 'accessories', sub: 'wallets', size: 'One size', condition: '[Condition]', details: '[Colour · Material · Measurements]', isNew: false, photos: [] }
];
