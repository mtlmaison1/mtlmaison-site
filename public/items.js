/* MtlMaison pieces shown on the website.
   One entry per piece. Newest first.
   cat: tops | bottoms | jackets | purses | shoes | accessories
   sub (accessories only): watches | belts | jewelry | wallets | sunglasses
   status: 'out' (optional) = not in stock. The site shows "Sold out · we can order it for you" and the piece can still be added to the cart as a special order.
   photos: files in assets/items/, first one is the cover. Add as many as you want (front, back, details, label...). Leave [] to show empty photo frames.
   color: black, white, cream, beige, camel, brown, grey, navy, blue, green, red, burgundy, pink, purple, yellow, orange, gold, silver or multi.
   cond: condition for the filter: nwt (new with tags), nwot (new without tags), excellent, verygood, good.
   size: letters XXS–XXL, women's numbers 00–16, men's waist 28–40, men's jacket 36–46, shoes in US/Canada sizes (5–11 women, 7–13 men), or 'One size'.
   quality: 'prestige' (finest) | 'signature' (very high) | 'essential' (good, everyday luxury).
   type: kind of piece. Tops: sweaters, cardigans, shirts, tshirts, hoodies · Bottoms: trousers, jeans, skirts, shorts · Jackets: coats, puffers, blazers, leather · Shoes: heels, boots, sneakers, dress, loafers, sandals · Bags: handbags, crossbody, totes, clutches, briefcases. (Accessories use sub.)
   gender: 'women' | 'men' | 'unisex' (optional) = who the piece is for. Leave it out to show it under both Women and Men.
   classic: true (optional) = shows in the Classics drawer and page (your most popular pieces).
   sale: true (optional) = shows in the Sale drawer and page, with a Sale badge.
   level: price hint shown as a tag: 1 = $ (lower range), 2 = $$ (middle), 3 = $$$ (higher). Leave it out to show no tag. Your own price range for each level stays private.
   included: what comes with the piece, e.g. ['Dust bag', 'Original box', 'Receipt']. Leave it out to show "Ask us what comes with this piece".

   THE ENTRIES BELOW ARE SAMPLES FOR THE PREVIEW. Replace them with real pieces before launch. */
window.MM_ITEMS = [
  { id: 'MM-0001', color: 'cream', cond: 'excellent', quality: 'signature', type: 'shirts', gender: 'women', level: 2, included: ['[Garment bag]'], brand: '[Brand A]', name: 'Silk shirt', cat: 'tops', size: 'M', condition: '[Condition]', details: '[Colour · Material · Measurements]', isNew: true, photos: [] },
  { id: 'MM-0002', color: 'camel', cond: 'verygood', quality: 'prestige', type: 'coats', gender: 'women', classic: true, level: 3, brand: '[Brand B]', name: 'Wool coat', cat: 'jackets', size: 'L', condition: '[Condition]', details: '[Colour · Material · Measurements]', isNew: true, photos: [] },
  { id: 'MM-0003', color: 'black', cond: 'excellent', quality: 'prestige', type: 'handbags', gender: 'women', classic: true, level: 3, included: ['[Dust bag]', '[Original box]', '[Strap]'], brand: '[Brand A]', name: 'Leather handbag', cat: 'purses', size: 'One size', condition: '[Condition]', details: '[Colour · Material · Measurements]', isNew: true, photos: [] },
  { id: 'MM-0004', color: 'white', cond: 'good', quality: 'essential', type: 'sneakers', gender: 'men', level: 2, included: ['[Box]', '[Extra laces]'], brand: '[Brand C]', name: 'Leather sneakers', cat: 'shoes', size: '9', condition: '[Condition]', details: '[Colour · Material · Measurements]', isNew: false, status: 'out', photos: [] },
  { id: 'MM-0005', color: 'silver', cond: 'excellent', quality: 'prestige', classic: true, level: 3, included: ['[Box]', '[Warranty card]', '[Extra links]'], brand: '[Brand B]', name: 'Watch', cat: 'accessories', sub: 'watches', size: 'One size', condition: '[Condition]', details: '[Colour · Material · Measurements]', isNew: true, photos: [] },
  { id: 'MM-0006', color: 'grey', cond: 'nwot', quality: 'signature', type: 'trousers', gender: 'men', sale: true, level: 2, brand: '[Brand C]', name: 'Tailored trousers', cat: 'bottoms', size: '32', condition: '[Condition]', details: '[Colour · Material · Measurements]', isNew: false, photos: [] },
  { id: 'MM-0007', color: 'brown', cond: 'verygood', quality: 'signature', type: 'crossbody', gender: 'women', level: 2, brand: '[Brand C]', name: 'Crossbody bag', cat: 'purses', size: 'One size', condition: '[Condition]', details: '[Colour · Material · Measurements]', isNew: false, photos: [] },
  { id: 'MM-0008', color: 'black', cond: 'nwt', quality: 'essential', level: 1, brand: '[Brand A]', name: 'Sunglasses', cat: 'accessories', sub: 'sunglasses', size: 'One size', condition: '[Condition]', details: '[Colour · Material · Measurements]', isNew: false, photos: [] },
  { id: 'MM-0009', color: 'beige', cond: 'good', quality: 'essential', type: 'sweaters', gender: 'women', sale: true, level: 1, brand: '[Brand B]', name: 'Knit sweater', cat: 'tops', size: 'S', condition: '[Condition]', details: '[Colour · Material · Measurements]', isNew: false, photos: [] },
  { id: 'MM-0010', color: 'navy', cond: 'excellent', quality: 'signature', type: 'puffers', gender: 'men', level: 3, brand: '[Brand A]', name: 'Puffer jacket', cat: 'jackets', size: 'M', condition: '[Condition]', details: '[Colour · Material · Measurements]', isNew: false, photos: [] },
  { id: 'MM-0011', color: 'blue', cond: 'verygood', quality: 'essential', type: 'jeans', gender: 'women', level: 1, brand: '[Brand C]', name: 'Denim jeans', cat: 'bottoms', size: '4', condition: '[Condition]', details: '[Colour · Material · Measurements]', isNew: false, photos: [] },
  { id: 'MM-0012', color: 'brown', cond: 'excellent', quality: 'signature', type: 'boots', gender: 'women', classic: true, level: 2, brand: '[Brand B]', name: 'Ankle boots', cat: 'shoes', size: '8', condition: '[Condition]', details: '[Colour · Material · Measurements]', isNew: false, photos: [] },
  { id: 'MM-0013', color: 'brown', cond: 'good', quality: 'essential', sale: true, level: 1, brand: '[Brand A]', name: 'Leather belt', cat: 'accessories', sub: 'belts', size: 'M', condition: '[Condition]', details: '[Colour · Material · Measurements]', isNew: false, photos: [] },
  { id: 'MM-0014', color: 'gold', cond: 'excellent', quality: 'signature', level: 2, brand: '[Brand C]', name: 'Chain necklace', cat: 'accessories', sub: 'jewelry', size: 'One size', condition: '[Condition]', details: '[Colour · Material · Measurements]', isNew: false, photos: [] },
  { id: 'MM-0015', color: 'black', cond: 'verygood', quality: 'essential', level: 1, brand: '[Brand B]', name: 'Leather wallet', cat: 'accessories', sub: 'wallets', size: 'One size', condition: '[Condition]', details: '[Colour · Material · Measurements]', isNew: false, photos: [] }
];
