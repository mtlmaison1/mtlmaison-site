/* MtlMaison website. Plain JavaScript, no build step.
   Pages (hash links): #/  ·  #/c/<category>  ·  #/c/accessories/<type>  ·  #/p/<item id>  ·  #/favourites  ·  #/search  ·  #/book */
(function () {
'use strict';
var CONFIG = window.MM_CONFIG || {};
var ITEMS = window.MM_ITEMS || [];
var ICONS = {"user": "<circle cx=\"12\" cy=\"8.4\" r=\"3.8\"/><path d=\"M4.6 20 C5.6 15.9 8.4 14 12 14 C15.6 14 18.4 15.9 19.4 20\"/>", "filter": "<path d=\"M4 6.5 H20 M7 12 H17 M10 17.5 H14\"/>", "star": "<path d=\"M12 3.6 L14.4 8.9 L20.2 9.5 L15.8 13.4 L17.1 19.2 L12 16.3 L6.9 19.2 L8.2 13.4 L3.8 9.5 L9.6 8.9 Z\"/>", "tag": "<path d=\"M3.6 12.4 L11.6 4.4 H19.6 V12.4 L11.6 20.4 Z\"/><circle cx=\"15.8\" cy=\"8.2\" r=\"1.4\"/>", "tops": "<path d=\"M8 4 L3.5 6.5 L5 10.5 L7 9.6 V20 H17 V9.6 L19 10.5 L20.5 6.5 L16 4 C15.4 5.7 13.9 6.8 12 6.8 C10.1 6.8 8.6 5.7 8 4 Z\"/>", "bottoms": "<path d=\"M7 3 H17 L18 21 H13.6 L12 10.5 L10.4 21 H6 Z\"/><path d=\"M7.1 6 H16.9\"/>", "jackets": "<path d=\"M8.5 4.5 C8.5 2.4 15.5 2.4 15.5 4.5\"/><path d=\"M8.5 4.5 L4.6 7 L3.4 13.4 L5.6 13.9 L6 21 H18 L18.4 13.9 L20.6 13.4 L19.4 7 L15.5 4.5\"/><path d=\"M8.5 4.5 Q12 7.6 15.5 4.5\"/><path d=\"M12 6.4 V21\"/><path d=\"M5.9 10 H18.1\"/><path d=\"M5.9 14 H18.1\"/><path d=\"M6 17.6 H18\"/>", "purses": "<path d=\"M4 10 H20 L19 20.5 H5 Z\"/><path d=\"M4 10 L6.2 14 H17.8 L20 10\"/><rect x=\"10.8\" y=\"13\" width=\"2.4\" height=\"2.4\" rx=\"0.4\"/><path d=\"M8.5 10 V8.2 C8.5 4.4 15.5 4.4 15.5 8.2 V10\"/><path d=\"M6.5 20.5 V21.5\"/><path d=\"M17.5 20.5 V21.5\"/>", "shoes": "<path d=\"M3.8 7.5 L4.6 12 C7.5 13 9.5 16 12 17.8 C14 19 16 19 21.5 19 C21.5 17.4 20.5 16.6 19 16.3 C15.5 15.6 13 14.8 11 13.4 C8.5 11.6 6 9.5 3.8 7.5 Z\"/><path d=\"M4.6 12 L5.2 20.5\"/><path d=\"M4.4 20.5 H6\"/>", "accessories": "<g transform=\"translate(0.5 0.5) scale(0.46)\" stroke-width=\"__W2__\"><circle cx=\"12\" cy=\"12\" r=\"5\"/><path d=\"M9 7.6 L10 3 H14 L15 7.6\"/><path d=\"M9 16.4 L10 21 H14 L15 16.4\"/><path d=\"M12 10 V12 L13.5 13.2\"/></g><g transform=\"translate(12.5 0.5) scale(0.46)\" stroke-width=\"__W2__\"><rect x=\"2\" y=\"9.5\" width=\"20\" height=\"5\" rx=\"1\"/><rect x=\"8.5\" y=\"8\" width=\"6\" height=\"8\" rx=\"1\"/><path d=\"M11.5 12 H17\"/></g><g transform=\"translate(0.5 12.5) scale(0.46)\" stroke-width=\"__W2__\"><path d=\"M2.5 10 H10 V12.5 A3.5 3.5 0 0 1 6.5 16 H6 A3.5 3.5 0 0 1 2.5 12.5 Z\"/><path d=\"M14 10 H21.5 V12.5 A3.5 3.5 0 0 1 18 16 H17.5 A3.5 3.5 0 0 1 14 12.5 Z\"/><path d=\"M10 11 Q12 9.8 14 11\"/><path d=\"M2.5 10 L1.5 7.5\"/><path d=\"M21.5 10 L22.5 7.5\"/></g><g transform=\"translate(12.5 12.5) scale(0.46)\" stroke-width=\"__W2__\"><path d=\"M6.5 4 H17.5 L21 9 L12 20.5 L3 9 Z\"/><path d=\"M3 9 H21\"/><path d=\"M9.5 4 L12 9 L14.5 4\"/><path d=\"M12 9 V20.5\"/></g>", "watches": "<circle cx=\"12\" cy=\"12\" r=\"5\"/><path d=\"M9 7.6 L10 3 H14 L15 7.6\"/><path d=\"M9 16.4 L10 21 H14 L15 16.4\"/><path d=\"M12 10 V12 L13.5 13.2\"/>", "belts": "<rect x=\"2\" y=\"9.5\" width=\"20\" height=\"5\" rx=\"1\"/><rect x=\"8.5\" y=\"8\" width=\"6\" height=\"8\" rx=\"1\"/><path d=\"M11.5 12 H17\"/>", "jewelry": "<path d=\"M6.5 4 H17.5 L21 9 L12 20.5 L3 9 Z\"/><path d=\"M3 9 H21\"/><path d=\"M9.5 4 L12 9 L14.5 4\"/><path d=\"M12 9 V20.5\"/>", "wallets": "<path d=\"M3.5 7.5 H18.5 A2 2 0 0 1 20.5 9.5 V18 A2 2 0 0 1 18.5 20 H5.5 A2 2 0 0 1 3.5 18 Z\"/><path d=\"M3.5 7.5 L15 4 V7.5\"/><path d=\"M20.5 12 H16.5 A1.75 1.75 0 0 0 16.5 15.5 H20.5\"/>", "sunglasses": "<path d=\"M2.5 10 H10 V12.5 A3.5 3.5 0 0 1 6.5 16 H6 A3.5 3.5 0 0 1 2.5 12.5 Z\"/><path d=\"M14 10 H21.5 V12.5 A3.5 3.5 0 0 1 18 16 H17.5 A3.5 3.5 0 0 1 14 12.5 Z\"/><path d=\"M10 11 Q12 9.8 14 11\"/><path d=\"M2.5 10 L1.5 7.5\"/><path d=\"M21.5 10 L22.5 7.5\"/>", "all": "<rect x=\"4\" y=\"4\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"13\" y=\"4\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"4\" y=\"13\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"13\" y=\"13\" width=\"7\" height=\"7\" rx=\"1\"/>", "new": "<path d=\"M9 3 H15 L19 7 V21 H5 V7 Z\"/><circle cx=\"12\" cy=\"7.5\" r=\"1.3\"/>", "bag": "<path d=\"M5 8 H19 L20 21 H4 Z\"/><path d=\"M9 8 V6.5 A3 3 0 0 1 15 6.5 V8\"/>", "truck": "<path d=\"M2.5 6.5 H14 V16.5 H2.5 Z\"/><path d=\"M14 10 H18.5 L21.5 13 V16.5 H14\"/><circle cx=\"7\" cy=\"17.8\" r=\"1.8\"/><circle cx=\"17.5\" cy=\"17.8\" r=\"1.8\"/>", "trash": "<path d=\"M5 7 H19\"/><path d=\"M9 7 V4.5 H15 V7\"/><path d=\"M6.5 7 L7.5 20 H16.5 L17.5 7\"/><path d=\"M10 11 V16\"/><path d=\"M14 11 V16\"/>", "heart": "<path d=\"M12 20 C12 20 4.5 15.4 4.5 9.6 A4 4 0 0 1 12 7.4 A4 4 0 0 1 19.5 9.6 C19.5 15.4 12 20 12 20 Z\"/>", "search": "<circle cx=\"11\" cy=\"11\" r=\"6.5\"/><path d=\"M16 16 L20.5 20.5\"/>", "menu": "<path d=\"M4 7 H20\"/><path d=\"M4 12 H20\"/><path d=\"M4 17 H20\"/>", "close": "<path d=\"M6 6 L18 18\"/><path d=\"M18 6 L6 18\"/>", "back": "<path d=\"M15 5 L8 12 L15 19\"/>", "chevron": "<path d=\"M6 9 L12 15 L18 9\"/>", "message": "<path d=\"M4 5 H20 V16 H9 L5 19.5 V16 H4 Z\"/>", "phone": "<rect x=\"7\" y=\"2.5\" width=\"10\" height=\"19\" rx=\"2\"/><path d=\"M11 18.5 H13\"/>", "mail": "<rect x=\"3\" y=\"5.5\" width=\"18\" height=\"13\" rx=\"1.5\"/><path d=\"M3.5 6.5 L12 13 L20.5 6.5\"/>", "calendar": "<rect x=\"3.5\" y=\"5\" width=\"17\" height=\"15.5\" rx=\"1.5\"/><path d=\"M3.5 10 H20.5\"/><path d=\"M8 3 V7\"/><path d=\"M16 3 V7\"/>", "check": "<path d=\"M5 12.5 L10 17.5 L19 7\"/>", "pin": "<path d=\"M12 21 C12 21 5.5 14.8 5.5 9.8 A6.5 6.5 0 0 1 18.5 9.8 C18.5 14.8 12 21 12 21 Z\"/><circle cx=\"12\" cy=\"9.8\" r=\"2.3\"/>", "clock": "<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M12 7.5 V12 L15 14\"/>"};

var CATS = ['tops', 'bottoms', 'jackets', 'purses', 'shoes', 'accessories'];
var SUBS = ['watches', 'belts', 'jewelry', 'wallets', 'sunglasses'];

var T = {
  en: {
    skip: 'Skip to content', topbar: 'Luxury, for less · Montréal · By appointment',
    shop: 'Shop', all: 'All pieces', 'new': 'New in', favourites: 'Favourites', search: 'Search', menu: 'Menu', close: 'Close', back: 'Back',
    tops: 'Tops', bottoms: 'Bottoms', jackets: 'Jackets', purses: 'Bags', classics: 'Classics', sale: 'Sale', saleBadge: 'Sale', shoes: 'Shoes', accessories: 'Accessories',
    watches: 'Watches', belts: 'Belts', jewelry: 'Jewelry', wallets: 'Wallets', sunglasses: 'Sunglasses',
    tops_d: 'Shirts, knits and tees', bottoms_d: 'Trousers, jeans and skirts', jackets_d: 'Coats, puffers and blazers', purses_d: 'Handbags and crossbody bags', shoes_d: 'Heels, boots and sneakers', accessories_d: 'Watches, belts, jewelry, wallets, sunglasses',
    heroT: 'Luxury, for less.', heroP: 'Designer clothes and accessories at fairer prices. Browse every piece here, then visit the Montréal boutique by appointment.',
    browse: 'Browse the collection', bookVisit: 'Book a visit',
    shopBy: 'Shop by category', newIn: 'New in', seeAll: 'See all pieces',
    howT: 'How it works', h1t: 'Browse', h1p: 'Look through every piece online and save your favourites with the heart.', h2t: 'Ask', h2p: 'Message us about any piece. We reply with the price and whether it is still available.', h3t: 'Visit', h3p: 'Book a private appointment in Montréal to see and try on your pieces.',
    whyT: 'Why MtlMaison', w1t: 'Hand-checked', w1p: 'Every piece is inspected before it is listed.', w2t: 'Fairer prices', w2p: 'Designer quality without the full retail price.', w3t: 'Personal', w3p: 'A private appointment, not a busy shop floor.',
    visitT: 'Visit us in Montréal', visitP: 'By appointment only.', msgUs: 'Message us on Instagram',
    pieces: 'pieces', piece: 'piece', priceReq: 'Price on request', askPiece: 'Ask about this piece', askAllFav: 'Ask about all favourites',
    save: 'Save to favourites', saved: 'Saved to favourites', addFav: 'Add to favourites', removeFav: 'Remove from favourites',
    sort: 'Sort', sortNew: 'Newest', sortAz: 'Name A–Z', size: 'Size', allSizes: 'All sizes', lvlLbl: 'Price', lvlAll: 'All prices', lvlWord: ['Lower price range', 'Middle price range', 'Higher price range'], lvlNote: '$ to $$$ gives you an idea of the price. Ask us and we reply with the exact price.', lvlMore: 'How it works',
    brand: 'Brand', condition: 'Condition', ref: 'Reference', category: 'Category', details: 'Details',
    byAppt: 'Viewing is by appointment. Prices are shared when you ask. There is no online checkout.',
    noPieces: 'No pieces here yet.', noPiecesP: 'New pieces arrive often. Tell us what you are looking for.', clear: 'Clear filters',
    lookingT: 'Can’t find what you’re looking for?', lookingP: 'Tell us the piece, size or brand and we will keep an eye out.', tellUs: 'Tell us',
    favEmpty: 'No favourites yet', favEmptyP: 'Tap the heart on any piece to save it here.', favT: 'Your favourites', favNote: 'Saved on this device only.',
    searchT: 'Search', searchPh: 'Brand, piece or reference', searchNone: 'Nothing found. Try another word or ask us directly.', searchHint: 'Try “bag”, “wool” or a brand name.',
    related: 'You may also like', notFound: 'We could not find that page.', backHome: 'Back to home',
    contactT: 'Ask about', contactP: 'Choose how you would like to reach us.', viaIg: 'Instagram message', viaSms: 'Text message', viaMail: 'Email', copyMsg: 'Copy message', copied: 'Message copied', igHelp: 'Paste the message into the chat.',
    msgOne: function (it) { return 'Hello MtlMaison, I would like to ask about ' + it + '. Is it still available, and what is the price? Thank you.'; },
    msgMany: 'Hello MtlMaison, I would like to ask about these pieces. Are they still available, and what are the prices? Thank you.',
    msgGen: 'Hello MtlMaison, I have a question. Thank you.',
    bookT: 'Book a visit', bookP: 'Private appointments in Montréal. Tell us when suits you and we will confirm.',
    fName: 'Your name', fEmail: 'Email', fPhone: 'Phone (optional)', fDate: 'Preferred date', fTime: 'Preferred time', fNote: 'Anything we should know? (optional)',
    send: 'Send request', errName: 'Please enter your name.', errEmail: 'Please enter a valid email.', errDate: 'Please choose a date.', errTime: 'Please choose a time.',
    sentT: 'Almost done', sentP: 'Your email app should open with your request. Send it from there. If nothing opens, copy the request below or message us on Instagram.',
    privNote: 'We only use this to answer your request.', privLink: 'Privacy policy',
    pick: 'Pick a time', calHelp: 'Pick a time that suits you.', openCal: 'Open the calendar in a new tab',
    hoursL: 'Hours', followL: 'Follow', contactL: 'Contact', shopL: 'Shop',
    rights: 'MtlMaison · Montréal', contactUs: 'Contact us', langBtn: 'FR', langLbl: 'Passer au français',
    privT: 'Privacy policy', privUpd: 'Last updated: November 2026',
    privBody: function (c) { return [
      ['Who we are', 'MtlMaison is a Montréal boutique that sells designer clothes and accessories by appointment. The person in charge of personal information is ' + c.name + ', reachable at ' + c.email + '.'],
      ['What we collect', 'Only what you give us when you contact us or request a visit: your name, email address, phone number (optional), the pieces in your cart, whether you want pickup or delivery, your delivery city if you choose delivery, preferred date and time if you book a visit, and your message. We do not ask for payment details because nothing is paid on this website.'],
      ['Why we collect it', 'To answer your questions, tell you about a piece and arrange your appointment. We do not use it for anything else, and we do not sell or rent it.'],
      ['Who sees it', 'Only the MtlMaison team. If you message us on Instagram or TikTok, those platforms handle your message under their own policies.'],
      ['Your device', 'This site saves your cart, your favourites and your language choice on your own device so they are there next time. This stays on your device, and you can clear it at any time in your browser settings.'],
      ['How long we keep it', 'Only as long as needed to handle your request. Then we delete it.'],
      ['Your rights', 'You can ask to see, correct or delete your information, or withdraw your consent, at any time by writing to ' + c.email + '.']
    ]; }
  },
  fr: {
    skip: 'Aller au contenu', topbar: 'Le luxe, à meilleur prix · Montréal · Sur rendez-vous',
    shop: 'Boutique', all: 'Toutes les pièces', 'new': 'Nouveautés', favourites: 'Favoris', search: 'Recherche', menu: 'Menu', close: 'Fermer', back: 'Retour',
    tops: 'Hauts', bottoms: 'Bas', jackets: 'Manteaux', purses: 'Sacs', classics: 'Classiques', sale: 'Soldes', saleBadge: 'Solde', shoes: 'Chaussures', accessories: 'Accessoires',
    watches: 'Montres', belts: 'Ceintures', jewelry: 'Bijoux', wallets: 'Portefeuilles', sunglasses: 'Lunettes de soleil',
    tops_d: 'Chemises, tricots et t-shirts', bottoms_d: 'Pantalons, jeans et jupes', jackets_d: 'Manteaux, doudounes et blazers', purses_d: 'Sacs à main et sacs bandoulière', shoes_d: 'Talons, bottes et espadrilles', accessories_d: 'Montres, ceintures, bijoux, portefeuilles, lunettes',
    heroT: 'Le luxe, à meilleur prix.', heroP: 'Vêtements et accessoires de designer à des prix plus justes. Parcourez chaque pièce ici, puis venez à la boutique de Montréal sur rendez-vous.',
    browse: 'Parcourir la collection', bookVisit: 'Prendre rendez-vous',
    shopBy: 'Magasiner par catégorie', newIn: 'Nouveautés', seeAll: 'Voir toutes les pièces',
    howT: 'Comment ça marche', h1t: 'Parcourir', h1p: 'Regardez chaque pièce en ligne et gardez vos favoris avec le cœur.', h2t: 'Demander', h2p: 'Écrivez-nous pour toute pièce. Nous répondons avec le prix et la disponibilité.', h3t: 'Visiter', h3p: 'Prenez un rendez-vous privé à Montréal pour voir et essayer vos pièces.',
    whyT: 'Pourquoi MtlMaison', w1t: 'Vérifié à la main', w1p: 'Chaque pièce est inspectée avant d’être affichée.', w2t: 'Prix plus justes', w2p: 'La qualité du designer sans le plein prix.', w3t: 'Personnel', w3p: 'Un rendez-vous privé, pas une boutique achalandée.',
    visitT: 'Venez nous voir à Montréal', visitP: 'Sur rendez-vous seulement.', msgUs: 'Écrivez-nous sur Instagram',
    pieces: 'pièces', piece: 'pièce', priceReq: 'Prix sur demande', askPiece: 'Demander cette pièce', askAllFav: 'Demander tous mes favoris',
    save: 'Ajouter aux favoris', saved: 'Dans vos favoris', addFav: 'Ajouter aux favoris', removeFav: 'Retirer des favoris',
    sort: 'Trier', sortNew: 'Plus récent', sortAz: 'Nom A–Z', size: 'Taille', allSizes: 'Toutes les tailles', lvlLbl: 'Prix', lvlAll: 'Tous les prix', lvlWord: ['Gamme de prix plus basse', 'Gamme de prix moyenne', 'Gamme de prix plus élevée'], lvlNote: 'De $ à $$$ : une idée du prix. Demandez-nous et nous répondons avec le prix exact.', lvlMore: 'Comment ça marche',
    brand: 'Marque', condition: 'État', ref: 'Référence', category: 'Catégorie', details: 'Détails',
    byAppt: 'Les visites se font sur rendez-vous. Les prix sont donnés sur demande. Il n’y a pas de paiement en ligne.',
    noPieces: 'Aucune pièce pour l’instant.', noPiecesP: 'De nouvelles pièces arrivent souvent. Dites-nous ce que vous cherchez.', clear: 'Effacer les filtres',
    lookingT: 'Vous ne trouvez pas ce que vous cherchez?', lookingP: 'Dites-nous la pièce, la taille ou la marque et nous garderons l’œil ouvert.', tellUs: 'Écrivez-nous',
    favEmpty: 'Aucun favori pour l’instant', favEmptyP: 'Touchez le cœur sur une pièce pour la garder ici.', favT: 'Vos favoris', favNote: 'Gardés sur cet appareil seulement.',
    searchT: 'Recherche', searchPh: 'Marque, pièce ou référence', searchNone: 'Rien trouvé. Essayez un autre mot ou écrivez-nous.', searchHint: 'Essayez « sac », « laine » ou une marque.',
    related: 'Vous aimerez aussi', notFound: 'Cette page est introuvable.', backHome: 'Retour à l’accueil',
    contactT: 'Demander', contactP: 'Choisissez comment nous joindre.', viaIg: 'Message Instagram', viaSms: 'Message texte', viaMail: 'Courriel', copyMsg: 'Copier le message', copied: 'Message copié', igHelp: 'Collez le message dans la conversation.',
    msgOne: function (it) { return 'Bonjour MtlMaison, j’aimerais en savoir plus sur ' + it + '. Est-elle encore disponible, et quel est le prix? Merci.'; },
    msgMany: 'Bonjour MtlMaison, j’aimerais en savoir plus sur ces pièces. Sont-elles encore disponibles, et quels sont les prix? Merci.',
    msgGen: 'Bonjour MtlMaison, j’ai une question. Merci.',
    bookT: 'Prendre rendez-vous', bookP: 'Rendez-vous privés à Montréal. Dites-nous ce qui vous convient et nous confirmerons.',
    fName: 'Votre nom', fEmail: 'Courriel', fPhone: 'Téléphone (facultatif)', fDate: 'Date souhaitée', fTime: 'Heure souhaitée', fNote: 'Quelque chose à nous dire? (facultatif)',
    send: 'Envoyer la demande', errName: 'Veuillez entrer votre nom.', errEmail: 'Veuillez entrer un courriel valide.', errDate: 'Veuillez choisir une date.', errTime: 'Veuillez choisir une heure.',
    sentT: 'Presque terminé', sentP: 'Votre application courriel devrait s’ouvrir avec votre demande. Envoyez-la de là. Si rien ne s’ouvre, copiez la demande ci-dessous ou écrivez-nous sur Instagram.',
    privNote: 'Nous utilisons ceci seulement pour répondre à votre demande.', privLink: 'Politique de confidentialité',
    pick: 'Choisir une heure', calHelp: 'Choisissez l’heure qui vous convient.', openCal: 'Ouvrir le calendrier dans un nouvel onglet',
    hoursL: 'Heures', followL: 'Suivez-nous', contactL: 'Contact', shopL: 'Boutique',
    rights: 'MtlMaison · Montréal', contactUs: 'Nous joindre', langBtn: 'EN', langLbl: 'Switch to English',
    privT: 'Politique de confidentialité', privUpd: 'Dernière mise à jour : novembre 2026',
    privBody: function (c) { return [
      ['Qui nous sommes', 'MtlMaison est une boutique montréalaise qui vend des vêtements et accessoires de designer, sur rendez-vous. La personne responsable des renseignements personnels est ' + c.name + ', joignable à ' + c.email + '.'],
      ['Ce que nous recueillons', 'Seulement ce que vous nous donnez lorsque vous nous écrivez ou demandez une visite : votre nom, votre courriel, votre téléphone (facultatif), les pièces de votre panier, votre choix de ramassage ou de livraison, votre ville de livraison si vous choisissez la livraison, la date et l’heure souhaitées si vous prenez rendez-vous, et votre message. Nous ne demandons aucun renseignement de paiement, car rien ne se vend sur ce site.'],
      ['Pourquoi nous le recueillons', 'Pour répondre à vos questions, vous renseigner sur une pièce et fixer votre rendez-vous. Nous ne l’utilisons à aucune autre fin, et nous ne le vendons ni ne le louons.'],
      ['Qui y a accès', 'Seulement l’équipe MtlMaison. Si vous nous écrivez sur Instagram ou TikTok, ces plateformes traitent votre message selon leurs propres politiques.'],
      ['Votre appareil', 'Ce site garde votre panier, vos favoris et votre choix de langue sur votre propre appareil pour les retrouver la prochaine fois. Cela reste sur votre appareil, et vous pouvez l’effacer en tout temps dans les paramètres de votre navigateur.'],
      ['Durée de conservation', 'Seulement le temps nécessaire pour traiter votre demande. Ensuite, nous la supprimons.'],
      ['Vos droits', 'Vous pouvez demander à voir, corriger ou supprimer vos renseignements, ou retirer votre consentement, en tout temps en écrivant à ' + c.email + '.']
    ]; }
  }
};


var T2 = {
  en: {
    cart: 'Cart', addCart: 'Add to cart', inCart: 'In cart', removeCart: 'Remove from cart', remove: 'Remove', addAllCart: 'Add all to cart',
    cartT: 'Your cart', cartHint: 'The more pieces you choose, the better your price.',
    cartEmpty: 'Your cart is empty', cartEmptyP: 'Add the pieces you like, then send us your request. Nothing to pay now.',
    methodT: 'How would you like to receive your pieces?',
    pickup: 'Pickup in Montréal', pickupP: 'We share the pickup address as soon as we agree on your price.',
    delivery: 'Delivery anywhere', deliveryP: 'We confirm the delivery cost together with your final price.',
    fPlace: 'City and country for delivery', yourDetails: 'Your details',
    errMethod: 'Please choose pickup or delivery.', errPlace: 'Please tell us the city for delivery.', errCart: 'Your cart is empty.',
    cartNote: 'Nothing to pay now. We email you a final price and you decide. Pieces are not held until you say “I’m in”.',
    sendReq: 'Send my request', sending: 'Sending…',
    sentCartT: 'Request sent', sentCartP: function (e) { return 'Thank you. We will email you at ' + e + ' with your final price.'; },
    refL: 'Your reference', refNote: 'Keep this reference. If you don’t see our email, check your spam folder.',
    nextT: 'What happens next',
    failT: 'We could not send your request.', failP: 'Please try again, or send it by email instead.', sendByMail: 'Send by email',
    howNav: 'How it works', fullDetails: 'See the full details',
    howLead: 'No online payment and no pressure. The whole process, in four steps.',
    sLabel: ['Choose', 'Send', 'Price', 'Decide'],
    sTitle: ['Fill your cart', 'Send your request', 'Get your price', 'You decide'],
    sText: [
      'Browse the collection and add the pieces you like to your cart. The more pieces you take, the better your price.',
      'Choose pickup in Montréal or delivery anywhere, add your email and send. There is nothing to pay at this point.',
      'We email you the final price for everything in your cart. If you chose delivery, the delivery cost is included.',
      'Look at the price and tell us what you think. There are two ways it can go:'],
    sShort: ['Add the pieces you like.', 'Pick pickup or delivery.', 'We email your final price.', 'Agree, or ask for changes.'],
    pickupDetail: 'We email you the pickup address once you say “I’m in”. Pickup is in Montréal.',
    deliveryDetail: 'We deliver anywhere. The delivery cost is confirmed with your final price.',
    branchIn: 'I’m in', branchChange: 'I’d like changes',
    inText: 'Click “I’m in” in our email. We then contact you about pickup or delivery, share the pickup address if you chose pickup, and give you the next steps.',
    changeText: 'Reply to our email or click the link in it and tell us what doesn’t work or what you would like to modify: fewer pieces, another price, anything. We will try to find a solution together.',
    back: 'Back', next: 'Next', stepOf: function (a, b) { return 'Step ' + a + ' of ' + b; },
    faqT: 'Quick answers',
    faq: [
      ['Do I pay now?', 'No. Nothing is paid on the website. You pay only after you agree on the price and we arrange pickup or delivery.'],
      ['How is the price decided?', 'Each piece is priced on request. The more pieces you take, the better your final price. We always send it to you by email first.'],
      ['Are my pieces held while we agree on a price?', 'No. Pieces stay available to everyone until you click “I’m in”, so reply quickly if you really want something.'],
      ['What if I don’t agree with the price?', 'No problem. Tell us what doesn’t work or what you would like to change and we will try to find a solution.'],
      ['Where is the pickup?', 'In Montréal. We share the exact address by email once we agree on everything.']],
    replyT: 'Your request', replyAsk: 'We sent you a price by email. What would you like to do?',
    imIn: 'I’m in', imInP: 'I agree with the price and everything else.',
    wantChanges: 'I’d like changes', wantChangesP: 'Tell us what doesn’t work or what to modify.',
    fRef: 'Reference', fChange: 'What would you like to change?', fOptEmail: 'Your email (optional)',
    confirmIn: 'Confirm “I’m in”', sendChanges: 'Send my changes',
    errRef: 'Please enter your reference.', errMsg: 'Please tell us what you would like to change.',
    doneIn: 'Great, thank you. We will contact you about pickup or delivery and the next steps.',
    doneChange: 'Thank you. We received your message and we will find a solution together.',
    replyFail: 'We could not send this. Please try again or email us.',
    byAppt: 'No payment online. Add pieces to your cart and we email you a final price. The more pieces, the better the price.',
    cartAdded: 'Added to your cart'
  },
  fr: {
    cart: 'Panier', addCart: 'Ajouter au panier', inCart: 'Au panier', removeCart: 'Retirer du panier', remove: 'Retirer', addAllCart: 'Tout ajouter au panier',
    cartT: 'Votre panier', cartHint: 'Plus vous choisissez de pièces, meilleur est votre prix.',
    cartEmpty: 'Votre panier est vide', cartEmptyP: 'Ajoutez les pièces qui vous plaisent, puis envoyez-nous votre demande. Rien à payer maintenant.',
    methodT: 'Comment souhaitez-vous recevoir vos pièces?',
    pickup: 'Ramassage à Montréal', pickupP: 'Nous vous donnons l’adresse de ramassage dès que le prix est convenu.',
    delivery: 'Livraison partout', deliveryP: 'Nous confirmons le coût de livraison avec votre prix final.',
    fPlace: 'Ville et pays de livraison', yourDetails: 'Vos coordonnées',
    errMethod: 'Veuillez choisir le ramassage ou la livraison.', errPlace: 'Veuillez indiquer la ville de livraison.', errCart: 'Votre panier est vide.',
    cartNote: 'Rien à payer maintenant. Nous vous envoyons un prix final par courriel et vous décidez. Les pièces ne sont pas réservées avant que vous disiez « J’en suis ».',
    sendReq: 'Envoyer ma demande', sending: 'Envoi…',
    sentCartT: 'Demande envoyée', sentCartP: function (e) { return 'Merci. Nous vous écrirons à ' + e + ' avec votre prix final.'; },
    refL: 'Votre référence', refNote: 'Gardez cette référence. Si vous ne voyez pas notre courriel, vérifiez vos pourriels.',
    nextT: 'Et ensuite',
    failT: 'Nous n’avons pas pu envoyer votre demande.', failP: 'Réessayez, ou envoyez-la plutôt par courriel.', sendByMail: 'Envoyer par courriel',
    howNav: 'Comment ça marche', fullDetails: 'Voir tous les détails',
    howLead: 'Pas de paiement en ligne et aucune pression. Tout le processus, en quatre étapes.',
    sLabel: ['Choisir', 'Envoyer', 'Prix', 'Décider'],
    sTitle: ['Remplissez votre panier', 'Envoyez votre demande', 'Recevez votre prix', 'Vous décidez'],
    sText: [
      'Parcourez la collection et ajoutez les pièces qui vous plaisent à votre panier. Plus vous prenez de pièces, meilleur est votre prix.',
      'Choisissez le ramassage à Montréal ou la livraison partout, ajoutez votre courriel et envoyez. Il n’y a rien à payer à cette étape.',
      'Nous vous envoyons par courriel le prix final pour tout ce qui est dans votre panier. Si vous avez choisi la livraison, son coût est inclus.',
      'Regardez le prix et dites-nous ce que vous en pensez. Deux possibilités :'],
    sShort: ['Ajoutez les pièces qui vous plaisent.', 'Ramassage ou livraison.', 'Nous écrivons votre prix final.', 'D’accord, ou demandez des changements.'],
    pickupDetail: 'Nous vous envoyons l’adresse de ramassage dès que vous dites « J’en suis ». Le ramassage se fait à Montréal.',
    deliveryDetail: 'Nous livrons partout. Le coût de livraison est confirmé avec votre prix final.',
    branchIn: 'J’en suis', branchChange: 'Je souhaite des changements',
    inText: 'Cliquez sur « J’en suis » dans notre courriel. Nous vous contactons ensuite au sujet du ramassage ou de la livraison, nous donnons l’adresse de ramassage si vous l’avez choisi, et nous vous indiquons les prochaines étapes.',
    changeText: 'Répondez à notre courriel ou cliquez sur le lien et dites-nous ce qui ne va pas ou ce que vous aimeriez modifier : moins de pièces, un autre prix, n’importe quoi. Nous chercherons une solution ensemble.',
    back: 'Retour', next: 'Suivant', stepOf: function (a, b) { return 'Étape ' + a + ' sur ' + b; },
    faqT: 'Réponses rapides',
    faq: [
      ['Est-ce que je paie maintenant?', 'Non. Rien ne se paie sur le site. Vous payez seulement après avoir accepté le prix et organisé le ramassage ou la livraison avec nous.'],
      ['Comment le prix est-il fixé?', 'Chaque pièce est offerte sur demande. Plus vous prenez de pièces, meilleur est votre prix final. Nous vous l’envoyons toujours d’abord par courriel.'],
      ['Mes pièces sont-elles réservées pendant que nous nous entendons sur le prix?', 'Non. Les pièces restent disponibles pour tout le monde jusqu’à ce que vous cliquiez sur « J’en suis ». Répondez vite si vous tenez vraiment à une pièce.'],
      ['Et si je ne suis pas d’accord avec le prix?', 'Aucun problème. Dites-nous ce qui ne va pas ou ce que vous aimeriez changer et nous chercherons une solution.'],
      ['Où se fait le ramassage?', 'À Montréal. Nous vous donnons l’adresse exacte par courriel une fois que tout est convenu.']],
    replyT: 'Votre demande', replyAsk: 'Nous vous avons envoyé un prix par courriel. Que souhaitez-vous faire?',
    imIn: 'J’en suis', imInP: 'Je suis d’accord avec le prix et le reste.',
    wantChanges: 'Je souhaite des changements', wantChangesP: 'Dites-nous ce qui ne va pas ou ce qu’il faut modifier.',
    fRef: 'Référence', fChange: 'Que souhaitez-vous modifier?', fOptEmail: 'Votre courriel (facultatif)',
    confirmIn: 'Confirmer « J’en suis »', sendChanges: 'Envoyer mes changements',
    errRef: 'Veuillez entrer votre référence.', errMsg: 'Veuillez nous dire ce que vous aimeriez modifier.',
    doneIn: 'Parfait, merci. Nous vous contacterons au sujet du ramassage ou de la livraison et des prochaines étapes.',
    doneChange: 'Merci. Nous avons reçu votre message et nous trouverons une solution ensemble.',
    replyFail: 'Nous n’avons pas pu envoyer ceci. Réessayez ou écrivez-nous.',
    byAppt: 'Aucun paiement en ligne. Ajoutez des pièces à votre panier et nous vous envoyons un prix final par courriel. Plus vous prenez de pièces, meilleur est le prix.',
    cartAdded: 'Ajouté à votre panier'
  }
};
['en', 'fr'].forEach(function (l) { for (var k in T2[l]) T[l][k] = T2[l][k]; });

/* ---------- clearer error messages (override earlier strings) ---------- */
var T3 = {
  en: {
    errName: 'Please type your name so we know who to reply to.',
    errEmail: 'Please type a valid email, like name@example.com. This is where we send your price.',
    errDate: 'Please choose the date you would like to visit.', errTime: 'Please choose a time for your visit.',
    errMethod: 'Please choose pickup or delivery.', errPlace: 'You chose delivery. Please type the city and country we should deliver to.',
    errCart: 'Your cart is empty. Add at least one piece, then send your request.',
    errReplyChoice: 'Please choose “I’m in” or “I’d like changes”.',
    errRef: 'Please type your reference. It is in our email and looks like MM-XXXXX.',
    errMsg: 'Please tell us what you would like to change.',
    errSumOne: 'One thing to fix before we can send this:', errSumMany: function (n) { return n + ' things to fix before we can send this:'; },
    errSumHelp: 'Tap a line to jump to it.',
    failTitle: 'We could not send your request',
    failOffline: 'Your device seems to be offline. Check your connection and press Send again. Your cart is saved.',
    failInvalid: 'Something is missing or not valid. Please check the fields marked above and press Send again.',
    failServer: 'Our email system did not accept your request. Nothing is lost and your cart is saved. Press Send again in a minute, or use the button below to send it from your own email app.',
    failBlocked: 'This page could not reach us. Please reload the page and try again, or send it by email instead.',
    replyFailOffline: 'Your device seems to be offline. Check your connection and press Send again.',
    replyFailInvalid: 'Something is missing or not valid. Please check your reference and try again.',
    replyFailServer: 'Our email system did not accept this. Please try again in a minute or email us directly.',
    e404T: 'Page not found', e404P: 'This page does not exist or has moved. The link may be old or mistyped. You can go back to the start or browse the collection.',
    errorT: 'Something went wrong', errorP: 'This page could not load. Your cart and favourites are safe. Please reload the page. If it keeps happening, message us on Instagram or by email.',
    reload: 'Reload the page', collection: 'Browse the collection', itemGone: 'This piece is no longer here. It may have been sold.'
  },
  fr: {
    errName: 'Veuillez écrire votre nom pour que nous sachions à qui répondre.',
    errEmail: 'Veuillez écrire un courriel valide, comme nom@exemple.com. C’est là que nous envoyons votre prix.',
    errDate: 'Veuillez choisir la date de votre visite.', errTime: 'Veuillez choisir l’heure de votre visite.',
    errMethod: 'Veuillez choisir le ramassage ou la livraison.', errPlace: 'Vous avez choisi la livraison. Veuillez écrire la ville et le pays de livraison.',
    errCart: 'Votre panier est vide. Ajoutez au moins une pièce, puis envoyez votre demande.',
    errReplyChoice: 'Veuillez choisir « Je suis partant » ou « Je voudrais des changements ».',
    errRef: 'Veuillez écrire votre référence. Elle est dans notre courriel et ressemble à MM-XXXXX.',
    errMsg: 'Veuillez nous dire ce que vous aimeriez modifier.',
    errSumOne: 'Une chose à corriger avant l’envoi :', errSumMany: function (n) { return n + ' choses à corriger avant l’envoi :'; },
    errSumHelp: 'Touchez une ligne pour y aller.',
    failTitle: 'Nous n’avons pas pu envoyer votre demande',
    failOffline: 'Votre appareil semble hors ligne. Vérifiez votre connexion et appuyez de nouveau sur Envoyer. Votre panier est conservé.',
    failInvalid: 'Il manque quelque chose ou une information n’est pas valide. Vérifiez les champs indiqués ci-dessus et réessayez.',
    failServer: 'Notre système de courriel n’a pas accepté votre demande. Rien n’est perdu et votre panier est conservé. Réessayez dans une minute, ou utilisez le bouton ci-dessous pour l’envoyer depuis votre application de courriel.',
    failBlocked: 'Cette page n’a pas pu nous joindre. Rechargez la page et réessayez, ou envoyez plutôt un courriel.',
    replyFailOffline: 'Votre appareil semble hors ligne. Vérifiez votre connexion et réessayez.',
    replyFailInvalid: 'Il manque quelque chose ou une information n’est pas valide. Vérifiez votre référence et réessayez.',
    replyFailServer: 'Notre système de courriel n’a pas accepté ceci. Réessayez dans une minute ou écrivez-nous directement.',
    e404T: 'Page introuvable', e404P: 'Cette page n’existe pas ou a été déplacée. Le lien est peut-être ancien ou mal écrit. Retournez à l’accueil ou parcourez la collection.',
    errorT: 'Un problème est survenu', errorP: 'Cette page n’a pas pu se charger. Votre panier et vos favoris sont en sécurité. Rechargez la page. Si cela continue, écrivez-nous sur Instagram ou par courriel.',
    reload: 'Recharger la page', collection: 'Voir la collection', itemGone: 'Cette pièce n’est plus ici. Elle a peut-être été vendue.'
  }
};
['en', 'fr'].forEach(function (l) { for (var k in T3[l]) T[l][k] = T3[l][k]; });

/* ---------- state ---------- */
function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
var lang = store('mm_lang') || ((navigator.language || '').toLowerCase().indexOf('fr') === 0 ? 'fr' : 'en');
if (lang !== 'fr') lang = 'en';
var favs = [];
try { favs = JSON.parse(store('mm_favs') || '[]'); } catch (e) { favs = []; }
var cart = [];
try { cart = JSON.parse(store('mm_cart') || '[]'); } catch (e) { cart = []; }

Object.assign(T.en, { armEy: 'The dressing room', armT: 'Open the armoire', armP: 'Clothes hang on the rail, smaller pieces live in the drawers.', armS1: 'Point at a piece or a drawer', armS2: 'Click to take it out', armS3: 'Click again to see the whole category', armNew: 'New arrivals', armSeeNew: 'See what’s new', armOpen: 'Open', armBack: 'Hang it back', armClose: 'Close the drawer', armPull: 'Click to open', armTake: 'Click to take it out', armFrom: 'From the rail', armFromD: 'From the drawer', armNone: 'New pieces are on their way.', armMirror1: 'Boutique', armMirror2: 'de mode', tops_arm: 'Knits & tops', jackets_arm: 'Jackets & coats', bottoms_arm: 'Trousers & bottoms', armShoes: 'Shoes', armBags: 'Bags', women: 'Women', men: 'Men', armShopFor: 'Shop for', armSeeAll: 'See all', armFromShelf: 'From the shelf', armPick: 'Pick a category', armX: 'Close', allGender: 'Everyone', armPullAcc: 'Open the accessories drawer' });
Object.assign(T.fr, { armEy: 'La garde-robe', armT: 'Ouvrez l’armoire', armP: 'Les vêtements sont sur la tringle, les petites pièces dans les tiroirs.', armS1: 'Pointez une pièce ou un tiroir', armS2: 'Cliquez pour la sortir', armS3: 'Cliquez encore pour voir toute la catégorie', armNew: 'Nouveautés', armSeeNew: 'Voir les nouveautés', armOpen: 'Voir', armBack: 'La raccrocher', armClose: 'Fermer le tiroir', armPull: 'Cliquez pour ouvrir', armTake: 'Cliquez pour la sortir', armFrom: 'De la tringle', armFromD: 'Du tiroir', armNone: 'De nouvelles pièces arrivent bientôt.', armMirror1: 'Boutique', armMirror2: 'de mode', tops_arm: 'Tricots et hauts', jackets_arm: 'Manteaux et vestes', bottoms_arm: 'Pantalons et bas', armShoes: 'Chaussures', armBags: 'Sacs', women: 'Femmes', men: 'Hommes', armShopFor: 'Magasiner pour', armSeeAll: 'Tout voir', armFromShelf: 'De l’étagère', armPick: 'Choisissez une catégorie', armX: 'Fermer', allGender: 'Tout le monde', armPullAcc: 'Ouvrir le tiroir des accessoires' });

Object.assign(T.en, { incT: 'What’s included', incNone: 'Ask us what comes with this piece.', photosT: 'Photos of this piece', photosN: 'photos', photosNone: 'Real photos of this piece are coming soon. Ask us and we send you more.', slotFront: 'Front', slotBack: 'Back', slotDetail: 'Details', slotLabel: 'Label', lbClose: 'Close photos', lbPrev: 'Previous photo', lbNext: 'Next photo', viewPhoto: 'View photo' });
Object.assign(T.fr, { incT: 'Ce qui est inclus', incNone: 'Demandez-nous ce qui vient avec cette pièce.', photosT: 'Photos de la pièce', photosN: 'photos', photosNone: 'Les vraies photos de cette pièce arrivent bientôt. Demandez-nous et on vous en envoie d’autres.', slotFront: 'Devant', slotBack: 'Dos', slotDetail: 'Détails', slotLabel: 'Étiquette', lbClose: 'Fermer les photos', lbPrev: 'Photo précédente', lbNext: 'Photo suivante', viewPhoto: 'Voir la photo' });
var GARM = {"tops": "<g transform=\"translate(80 40) scale(3.3) translate(-32 -9)\"><defs><linearGradient id=\"gKnit\" x1=\"0\" x2=\"1\"><stop offset=\"0\" stop-color=\"#D3C0A0\"/><stop offset=\".5\" stop-color=\"#EDE1CB\"/><stop offset=\"1\" stop-color=\"#D3C0A0\"/></linearGradient><linearGradient id=\"gKnitV\" x1=\"0\" x2=\"0\" y1=\"0\" y2=\"1\"><stop offset=\".55\" stop-color=\"#5A4636\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#5A4636\" stop-opacity=\".16\"/></linearGradient></defs><path d=\"M26 9 H38 V15 C42.5 16 46 18 48 21.5 L50.5 46 L45.5 47 L43.5 31 V55 H20.5 V31 L18.5 47 L13.5 46 L16 21.5 C18 18 21.5 16 26 15 Z\" fill=\"url(#gKnit)\"/><path d=\"M26 9 H38 V15 C42.5 16 46 18 48 21.5 L50.5 46 L45.5 47 L43.5 31 V55 H20.5 V31 L18.5 47 L13.5 46 L16 21.5 C18 18 21.5 16 26 15 Z\" fill=\"url(#gKnitV)\"/><path d=\"M24.5 18.5 V51 M28.2 18.5 V51 M32 18.5 V51 M35.8 18.5 V51 M39.5 18.5 V51 \" fill=\"none\" stroke=\"#D6C4A4\" stroke-width=\"0.35\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M26 9 H38 V15 H26 Z\" fill=\"#E2D3BA\"/><path d=\"M26.8 9.6 V14.6 M27.9 9.6 V14.6 M29.1 9.6 V14.6 M30.2 9.6 V14.6 M31.4 9.6 V14.6 M32.5 9.6 V14.6 M33.7 9.6 V14.6 M34.9 9.6 V14.6 M36.0 9.6 V14.6 M37.1 9.6 V14.6 \" fill=\"none\" stroke=\"#BCA57F\" stroke-width=\"0.28\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M26 12.2 H38\" fill=\"none\" stroke=\"#A8906A\" stroke-width=\"0.35\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M20.5 51.6 H43.5 V55 H20.5 Z\" fill=\"#E2D3BA\"/><path d=\"M21.6 51.9 V54.6 M23.1 51.9 V54.6 M24.6 51.9 V54.6 M26.1 51.9 V54.6 M27.6 51.9 V54.6 M29.1 51.9 V54.6 M30.6 51.9 V54.6 M32.1 51.9 V54.6 M33.6 51.9 V54.6 M35.1 51.9 V54.6 M36.6 51.9 V54.6 M38.1 51.9 V54.6 M39.6 51.9 V54.6 M41.1 51.9 V54.6 M42.6 51.9 V54.6 \" fill=\"none\" stroke=\"#BCA57F\" stroke-width=\"0.28\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M13.8 43.4 L18.9 44.4 L18.5 47 L13.5 46 Z\" fill=\"#E2D3BA\"/><path d=\"M50.2 43.4 L45.1 44.4 L45.5 47 L50.5 46 Z\" fill=\"#E2D3BA\"/><path d=\"M20.5 31 V23.5 M43.5 31 V23.5\" fill=\"none\" stroke=\"#A8906A\" stroke-width=\"0.45\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M17.4 23 C17 30 16.6 37 15.6 43.8 M46.6 23 C47 30 47.4 37 48.4 43.8\" fill=\"none\" stroke=\"#C9B48F\" stroke-width=\"0.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M18.6 22.2 C20.6 25.4 21.4 28.6 21.2 32 M45.4 22.2 C43.4 25.4 42.6 28.6 42.8 32 M29 16.4 C28.4 19.6 28.6 22.4 29.6 25.2 M35 16.4 C35.6 19.6 35.4 22.4 34.4 25.2\" fill=\"none\" stroke=\"#B59C76\" stroke-width=\"0.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\".8\"/><path d=\"M26 9 H38 V15 C42.5 16 46 18 48 21.5 L50.5 46 L45.5 47 L43.5 31 V55 H20.5 V31 L18.5 47 L13.5 46 L16 21.5 C18 18 21.5 16 26 15 Z\" fill=\"none\" stroke=\"#5A4636\" stroke-width=\"0.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M26 15 H38\" fill=\"none\" stroke=\"#5A4636\" stroke-width=\"0.45\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"32\" cy=\"9.25\" rx=\"5.7\" ry=\".8\" fill=\"#5A4636\" opacity=\".55\"/></g><path d=\"M80 41 V29 C80 25.6 84.6 24.4 86 20.6 C87.6 16 83.6 12.4 79.6 13 C76.2 13.5 74.6 16.6 75.6 19.6\" stroke=\"#3B2A1E\" stroke-width=\"2.6\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M80.9 41 V29.4 C80.9 26.6 84.2 25.2 85.3 22.4\" stroke=\"#8E7458\" stroke-width=\".8\" stroke-linecap=\"round\" fill=\"none\" opacity=\".7\"/><rect x=\"70\" y=\"16\" width=\"9.6\" height=\"8\" style=\"fill:var(--muted,#5A4636)\"/>", "jackets": "<g transform=\"translate(80 40) scale(2.9) translate(-32 -4.5)\"><defs><linearGradient id=\"gPuf\" x1=\"0\" x2=\"1\"><stop offset=\"0\" stop-color=\"#18223C\"/><stop offset=\".5\" stop-color=\"#2A3A62\"/><stop offset=\"1\" stop-color=\"#18223C\"/></linearGradient></defs><path d=\"M24 8.5 C25 4.5 39 4.5 40 8.5 L41 13 C46 14 50 17 52 21 L55 45 C55.5 48.5 49.5 49 49 46 L47 30 V55 C40 57.5 24 57.5 17 55 V30 L15 46 C14.5 49 8.5 48.5 9 45 L12 21 C14 17 18 14 23 13 Z\" fill=\"url(#gPuf)\"/><path d=\"M19.5 18.1 Q32 16.9 44.5 18.1 M19.5 26.6 Q32 25.4 44.5 26.6 M19.5 35.6 Q32 34.4 44.5 35.6 M19.5 44.6 Q32 43.4 44.5 44.6 M19.5 52.2 Q32 51.2 44.5 52.2 \" fill=\"none\" stroke=\"#4A5F93\" stroke-width=\"1.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\".55\"/><path d=\"M17 24 H47 M17 33 H47 M17 42 H47 M17 50 H47\" fill=\"none\" stroke=\"#0E1526\" stroke-width=\"0.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M11.2 29.5 L16.8 29 M10.2 38 L16.6 37.6 M52.8 29.5 L47.2 29 M53.8 38 L47.4 37.6\" fill=\"none\" stroke=\"#0E1526\" stroke-width=\"0.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M12 25 Q13.5 24.4 15.6 24.6 M11 33.4 Q13 32.8 16.2 33 M48.4 24.6 Q50.5 24.4 52 25 M47.8 33 Q51 32.8 53 33.4\" fill=\"none\" stroke=\"#4A5F93\" stroke-width=\"0.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\".5\"/><path d=\"M24 8.5 C25 4.5 39 4.5 40 8.5 L41 13 C37.5 16.5 26.5 16.5 23 13 Z\" fill=\"#223156\"/><path d=\"M26.5 12.5 C28.5 8.5 35.5 8.5 37.5 12.5\" fill=\"none\" stroke=\"#0E1526\" stroke-width=\"0.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M32 15.5 V56.4\" fill=\"none\" stroke=\"#C9B79C\" stroke-width=\"0.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"31.1\" y=\"16\" width=\"1.8\" height=\"3.2\" rx=\".5\" fill=\"#C9B79C\"/><path d=\"M14.2 22 C15.6 25 16.4 28 16.6 31 M49.8 22 C48.4 25 47.6 28 47.4 31\" fill=\"none\" stroke=\"#0E1526\" stroke-width=\"0.45\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\".7\"/><path d=\"M24 8.5 C25 4.5 39 4.5 40 8.5 L41 13 C46 14 50 17 52 21 L55 45 C55.5 48.5 49.5 49 49 46 L47 30 V55 C40 57.5 24 57.5 17 55 V30 L15 46 C14.5 49 8.5 48.5 9 45 L12 21 C14 17 18 14 23 13 Z\" fill=\"none\" stroke=\"#0E1526\" stroke-width=\"0.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"32\" cy=\"6.2\" rx=\"6.2\" ry=\"1.1\" fill=\"#070B14\" opacity=\".85\"/></g><path d=\"M80 43 V29 C80 25.6 84.6 24.4 86 20.6 C87.6 16 83.6 12.4 79.6 13 C76.2 13.5 74.6 16.6 75.6 19.6\" stroke=\"#3B2A1E\" stroke-width=\"2.6\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M80.9 43 V29.4 C80.9 26.6 84.2 25.2 85.3 22.4\" stroke=\"#8E7458\" stroke-width=\".8\" stroke-linecap=\"round\" fill=\"none\" opacity=\".7\"/><rect x=\"70\" y=\"16\" width=\"9.6\" height=\"8\" style=\"fill:var(--muted,#5A4636)\"/>", "bottoms": "<path d=\"M80 31 V29 C80 25.6 84.6 24.4 86 20.6 C87.6 16 83.6 12.4 79.6 13 C76.2 13.5 74.6 16.6 75.6 19.6\" stroke=\"#3B2A1E\" stroke-width=\"2.6\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M80.9 31 V29.4 C80.9 26.6 84.2 25.2 85.3 22.4\" stroke=\"#8E7458\" stroke-width=\".8\" stroke-linecap=\"round\" fill=\"none\" opacity=\".7\"/><rect x=\"70\" y=\"16\" width=\"9.6\" height=\"8\" style=\"fill:var(--muted,#5A4636)\"/><g transform=\"translate(80 44.5) scale(3.2) translate(-32 -8)\"><defs><linearGradient id=\"gWool\" x1=\"0\" x2=\"1\"><stop offset=\"0\" stop-color=\"#8E6A48\"/><stop offset=\".5\" stop-color=\"#B48D66\"/><stop offset=\"1\" stop-color=\"#8E6A48\"/></linearGradient><linearGradient id=\"gWoolV\" x1=\"0\" x2=\"0\" y1=\"0\" y2=\"1\"><stop offset=\".6\" stop-color=\"#3A2A1E\" stop-opacity=\"0\"/><stop offset=\"1\" stop-color=\"#3A2A1E\" stop-opacity=\".18\"/></linearGradient></defs><path d=\"M19 8 Q32 9.4 45 8 L49 57 H35.5 L32 22 L28.5 57 H15 Z\" fill=\"url(#gWool)\"/><path d=\"M19 8 Q32 9.4 45 8 L49 57 H35.5 L32 22 L28.5 57 H15 Z\" fill=\"url(#gWoolV)\"/><path d=\"M19 8 Q32 9.4 45 8 L45.35 13 Q32 14.2 18.65 13 Z\" fill=\"#8A6646\"/><rect x=\"21\" y=\"7.6\" width=\"1.4\" height=\"5.8\" rx=\".4\" fill=\"#7A5A3D\"/><rect x=\"26.4\" y=\"7.6\" width=\"1.4\" height=\"5.8\" rx=\".4\" fill=\"#7A5A3D\"/><rect x=\"36.2\" y=\"7.6\" width=\"1.4\" height=\"5.8\" rx=\".4\" fill=\"#7A5A3D\"/><rect x=\"41.6\" y=\"7.6\" width=\"1.4\" height=\"5.8\" rx=\".4\" fill=\"#7A5A3D\"/><circle cx=\"32\" cy=\"10.4\" r=\".9\" fill=\"#E6DAC7\"/><path d=\"M32 13 V20.5\" fill=\"none\" stroke=\"#4A3626\" stroke-width=\"0.45\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M20.4 14.5 C23.5 14.8 25.2 16.6 25.6 19.4 M43.6 14.5 C40.5 14.8 38.8 16.6 38.4 19.4\" fill=\"none\" stroke=\"#4A3626\" stroke-width=\"0.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M25 13 L22 57 M39 13 L42 57\" fill=\"none\" stroke=\"#CDAE88\" stroke-width=\"0.45\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M25.6 13 L22.7 57 M39.6 13 L42.7 57\" fill=\"none\" stroke=\"#7A5A3D\" stroke-width=\"0.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M23.4 20 C22.6 30 21.6 40 20.4 52 M40.6 20 C41.4 30 42.4 40 43.6 52\" fill=\"none\" stroke=\"#7A5A3D\" stroke-width=\"0.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\".7\"/><path d=\"M19 8 Q32 9.4 45 8 L49 57 H35.5 L32 22 L28.5 57 H15 Z\" fill=\"none\" stroke=\"#4A3626\" stroke-width=\"0.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M18.65 13 Q32 14.2 45.35 13\" fill=\"none\" stroke=\"#4A3626\" stroke-width=\"0.45\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><defs><linearGradient id=\"gBronze\" x1=\"0\" x2=\"1\"><stop offset=\"0\" stop-color=\"#4A3626\"/><stop offset=\".5\" stop-color=\"#8E7458\"/><stop offset=\"1\" stop-color=\"#4A3626\"/></linearGradient><linearGradient id=\"gBar\" x1=\"0\" x2=\"0\" y1=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#C98B5A\"/><stop offset=\"1\" stop-color=\"#8A5230\"/></linearGradient></defs><path d=\"M27 31 H133 Q136 31 136 34 Q136 37 133 37 H27 Q24 37 24 34 Q24 31 27 31 Z\" fill=\"url(#gBar)\" stroke=\"#6E3F22\" stroke-width=\"1.1\"/><path d=\"M36 37 H44 L43.4 49.5 H36.6 Z\" fill=\"url(#gBronze)\" stroke=\"#2A1E17\" stroke-width=\"1\"/><path d=\"M35.4 46.5 H44.6\" stroke=\"#2A1E17\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><circle cx=\"40\" cy=\"40.5\" r=\"1.2\" fill=\"#C9B79C\"/><path d=\"M116 37 H124 L123.4 49.5 H116.6 Z\" fill=\"url(#gBronze)\" stroke=\"#2A1E17\" stroke-width=\"1\"/><path d=\"M115.4 46.5 H124.6\" stroke=\"#2A1E17\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><circle cx=\"120\" cy=\"40.5\" r=\"1.2\" fill=\"#C9B79C\"/>"};
var RISO = {"tops_w": "<g transform=\"translate(3 3)\"><path d=\"M26 10 L32 18 L38 10 C42.5 11 46 13 47.5 16.5 L51 50 L46 51.5 L43.5 28 L42.5 44 H21.5 L20.5 28 L18 51.5 L13 50 L16.5 16.5 C18 13 21.5 11 26 10 Z\" fill=\"#A3643A\" opacity=\"0.85\"/></g><path d=\"M26 10 L32 18 L38 10 C42.5 11 46 13 47.5 16.5 L51 50 L46 51.5 L43.5 28 L42.5 44 H21.5 L20.5 28 L18 51.5 L13 50 L16.5 16.5 C18 13 21.5 11 26 10 Z\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M26 10 L24.2 15.8 L30.2 19.4 M38 10 L39.8 15.8 L33.8 19.4\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M32 18 V44\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"34\" cy=\"22.5\" r=\"1.05\" fill=\"#F7F2EA\" stroke=\"#2A1E17\" stroke-width=\"0.95\"/><circle cx=\"34\" cy=\"27.2\" r=\"1.05\" fill=\"#F7F2EA\" stroke=\"#2A1E17\" stroke-width=\"0.95\"/><circle cx=\"34\" cy=\"31.9\" r=\"1.05\" fill=\"#F7F2EA\" stroke=\"#2A1E17\" stroke-width=\"0.95\"/><circle cx=\"34\" cy=\"36.6\" r=\"1.05\" fill=\"#F7F2EA\" stroke=\"#2A1E17\" stroke-width=\"0.95\"/><path d=\"M25.4 20.5 C27.0 21.3 27.0 22.6 25.4 24.3 C23.799999999999997 25.1 23.799999999999997 26.400000000000002 25.4 28.1 C27.0 28.9 27.0 30.200000000000003 25.4 31.9 C23.799999999999997 32.7 23.799999999999997 34.0 25.4 35.7 C27.0 36.5 27.0 37.8 25.4 39.5 M38.6 20.5 C40.2 21.3 40.2 22.6 38.6 24.3 C37.0 25.1 37.0 26.400000000000002 38.6 28.1 C40.2 28.9 40.2 30.200000000000003 38.6 31.9 C37.0 32.7 37.0 34.0 38.6 35.7 C40.2 36.5 40.2 37.8 38.6 39.5\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"0.95\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M21.6 40.6 H42.4\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M25 40.8 V43.6 M29 40.8 V43.6 M35 40.8 V43.6 M39 40.8 V43.6\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"0.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M13.4 46.6 L18.4 47.8 M50.6 46.6 L45.6 47.8\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>", "tops_m": "<g transform=\"translate(3 3)\"><path d=\"M26 9 H38 V15 C42.5 16 46 18 48 21.5 L50.5 46 L45.5 47 L43.5 31 V55 H20.5 V31 L18.5 47 L13.5 46 L16 21.5 C18 18 21.5 16 26 15 Z\" fill=\"#A3643A\" opacity=\"0.85\"/></g><path d=\"M26 9 H38 V15 C42.5 16 46 18 48 21.5 L50.5 46 L45.5 47 L43.5 31 V55 H20.5 V31 L18.5 47 L13.5 46 L16 21.5 C18 18 21.5 16 26 15 Z\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M26 12 H38 M26 15 H38 M20.5 51.5 H43.5 M14 42.5 L19 43.5 M50 42.5 L45 43.5\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M20.5 31 V24 M43.5 31 V24\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"0.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>", "bottoms_w": "<g transform=\"translate(3 3)\"><path d=\"M21 8 H43 C43.8 13 44.6 18 44.5 22 C44.4 27 41.2 32 41.8 38 C42.5 44 46.5 50 48.5 57 H34 C33.4 50 33.2 45 33.3 39 C33.4 32 33 27 32 23.5 C31 27 30.6 32 30.7 39 C30.8 45 30.6 50 30 57 H15.5 C17.5 50 21.5 44 22.2 38 C22.8 32 19.6 27 19.5 22 C19.4 18 20.2 13 21 8 Z\" fill=\"#A3643A\" opacity=\"0.85\"/></g><path d=\"M21 8 H43 C43.8 13 44.6 18 44.5 22 C44.4 27 41.2 32 41.8 38 C42.5 44 46.5 50 48.5 57 H34 C33.4 50 33.2 45 33.3 39 C33.4 32 33 27 32 23.5 C31 27 30.6 32 30.7 39 C30.8 45 30.6 50 30 57 H15.5 C17.5 50 21.5 44 22.2 38 C22.8 32 19.6 27 19.5 22 C19.4 18 20.2 13 21 8 Z\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M20.5 12.5 H43.5\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M32 12.5 V20\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"32\" cy=\"10.3\" r=\"0.9\" fill=\"#2A1E17\"/><path d=\"M21 15.5 C24 15.8 25.6 17.6 25.9 19.8 M43 15.5 C40 15.8 38.4 17.6 38.1 19.8\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"0.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>", "bottoms_m": "<g transform=\"translate(3 3)\"><path d=\"M19 8 H45 L49 57 H35.5 L32 22 L28.5 57 H15 Z\" fill=\"#A3643A\" opacity=\"0.85\"/></g><path d=\"M19 8 H45 L49 57 H35.5 L32 22 L28.5 57 H15 Z\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M19.3 13 H44.7\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M25 13 L22 57 M39 13 L42 57\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"0.95\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M32 13 V20\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>", "jackets_w": "<g transform=\"translate(3 3)\"><path d=\"M24 8 L32 18 L40 8 C44.5 9 48 11.5 49.5 15 L53 44 L48 45 L45.5 26 L47 57 H17 L18.5 26 L16 45 L11 44 L14.5 15 C16 11.5 19.5 9 24 8 Z\" fill=\"#A3643A\" opacity=\"0.85\"/></g><path d=\"M24 8 L32 18 L40 8 C44.5 9 48 11.5 49.5 15 L53 44 L48 45 L45.5 26 L47 57 H17 L18.5 26 L16 45 L11 44 L14.5 15 C16 11.5 19.5 9 24 8 Z\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M24 8 L27.4 22 L32 18 L36.6 22 L40 8\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M32 18 L35.6 31 L34.6 57\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M18.2 29.6 H45.8 M18.1 33.2 H45.9\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M37.4 33.4 L35.4 41.6 M38.6 33.4 L41 40.8\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"37.6\" cy=\"31.4\" r=\"1.1\" fill=\"#2A1E17\"/><path d=\"M11.6 41.4 L16.4 42.4 M52.4 41.4 L47.6 42.4\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>", "jackets_m": "<g transform=\"translate(3 3)\"><path d=\"M24 8.5 C25 4.5 39 4.5 40 8.5 L41 13 C46 14 50 17 52 21 L55 45 C55.5 48.5 49.5 49 49 46 L47 30 V55 C40 57.5 24 57.5 17 55 V30 L15 46 C14.5 49 8.5 48.5 9 45 L12 21 C14 17 18 14 23 13 Z\" fill=\"#A3643A\" opacity=\"0.85\"/></g><path d=\"M24 8.5 C25 4.5 39 4.5 40 8.5 L41 13 C46 14 50 17 52 21 L55 45 C55.5 48.5 49.5 49 49 46 L47 30 V55 C40 57.5 24 57.5 17 55 V30 L15 46 C14.5 49 8.5 48.5 9 45 L12 21 C14 17 18 14 23 13 Z\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M26.5 12.5 C28.5 8.5 35.5 8.5 37.5 12.5 M23 13 C26.5 16.5 37.5 16.5 41 13\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M32 15.5 V56.4\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M17 24 H47 M17 33 H47 M17 42 H47 M17 50 H47\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"0.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M11.2 29.5 L16.8 29 M10.2 38 L16.6 37.6 M52.8 29.5 L47.2 29 M53.8 38 L47.4 37.6\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"0.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>", "shoes_w": "<clipPath id=\"rqS\"><rect x=\"-4\" y=\"0\" width=\"65.2\" height=\"64\"/></clipPath><g clip-path=\"url(#rqS)\"><g transform=\"translate(1.8 1.6)\"><path d=\"M15.7 9.1 C11 10.5 6 14.5 4.9 19.5 C4.3 22.5 4.6 25.5 5.5 28 C6 29.2 6.4 30 6.6 30.8 L7.5 54.7 H8.9 L9.1 33.5 C9.3 31.2 10.6 29.8 12.6 29.9 C16.5 30.2 19 33 21.5 37.5 C24 42 27.5 47.5 33 50.2 C37 52 42 52.8 48 52.9 C53 53 57 52.8 59.6 51.8 C61.2 51.1 61.2 49.4 59.6 48.9 C56 48.2 51 48 47 46.7 C43 45.2 40 42.5 37 39 C33.5 35 30.5 31.6 27.8 29.2 C25.5 27 23.6 24.5 22 21.6 C19.8 17.6 17.8 13 15.7 9.1 Z\" fill=\"#A3643A\" opacity=\"0.85\"/></g></g><path d=\"M15.7 9.1 C11 10.5 6 14.5 4.9 19.5 C4.3 22.5 4.6 25.5 5.5 28 C6 29.2 6.4 30 6.6 30.8 L7.5 54.7 H8.9 L9.1 33.5 C9.3 31.2 10.6 29.8 12.6 29.9 C16.5 30.2 19 33 21.5 37.5 C24 42 27.5 47.5 33 50.2 C37 52 42 52.8 48 52.9 C53 53 57 52.8 59.6 51.8 C61.2 51.1 61.2 49.4 59.6 48.9 C56 48.2 51 48 47 46.7 C43 45.2 40 42.5 37 39 C33.5 35 30.5 31.6 27.8 29.2 C25.5 27 23.6 24.5 22 21.6 C19.8 17.6 17.8 13 15.7 9.1 Z\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M26.6 27.2 C23.4 23.4 20 16.4 16.4 9.8\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"0.95\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>", "shoes_m": "<clipPath id=\"rqO\"><rect x=\"-4\" y=\"0\" width=\"65.4\" height=\"64\"/></clipPath><g transform=\"translate(32 54.6) scale(1.1) translate(-32.6 -48.3)\"><g clip-path=\"url(#rqO)\"><g transform=\"translate(1.6 1.6)\"><path d=\"M5 44.6 C4.4 40 5 36.4 6.8 34.2 C7.6 33.4 8.8 33.4 10 34 C13 35 16.6 34.4 20 33.4 C22.4 32.6 24.4 31.6 26 31.4 C28.4 31.2 30.8 33.4 33 35.6 C37 38.6 42 40.4 47 41.8 C52 43.2 57 44.2 59.4 45.2 C60.4 45.6 60.6 46.2 60.2 46.4 H26 C22.6 46.4 20.4 45 18 44.6 Z\" fill=\"#A3643A\" opacity=\"0.85\"/></g><g transform=\"translate(1.6 1.6)\"><path d=\"M18 44.6 C20.4 45 22.6 46.4 26 46.4 H60.2 C60.9 46.6 60.9 47.6 60 47.9 C58 48.3 54 48.3 50 48.3 H31 C27 48.3 23 47.3 20.2 45.9 H18.6 V48.3 H5.4 C4.8 48.3 4.6 47.9 4.6 47.3 V44.6 Z\" fill=\"#A3643A\" opacity=\"0.85\"/></g></g><path d=\"M5 44.6 C4.4 40 5 36.4 6.8 34.2 C7.6 33.4 8.8 33.4 10 34 C13 35 16.6 34.4 20 33.4 C22.4 32.6 24.4 31.6 26 31.4 C28.4 31.2 30.8 33.4 33 35.6 C37 38.6 42 40.4 47 41.8 C52 43.2 57 44.2 59.4 45.2 C60.4 45.6 60.6 46.2 60.2 46.4 H26 C22.6 46.4 20.4 45 18 44.6 Z\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M18 44.6 C20.4 45 22.6 46.4 26 46.4 H60.2 C60.9 46.6 60.9 47.6 60 47.9 C58 48.3 54 48.3 50 48.3 H31 C27 48.3 23 47.3 20.2 45.9 H18.6 V48.3 H5.4 C4.8 48.3 4.6 47.9 4.6 47.3 V44.6 Z\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M19.8 36.2 C23.4 35.4 27.4 35.2 31.2 36.8\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"0.95\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M20.6 33.0 L21.5 35.800000000000004 M22.4 32.199999999999996 L23.299999999999997 35.0 M24.2 31.5 L25.099999999999998 34.3 M26.2 31.3 L27.099999999999998 34.1 M28.2 32.099999999999994 L29.099999999999998 34.9\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M33 35.8 C31.4 39.6 29 43.2 25.6 46.2\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M7.4 36 C11 36.8 15.6 36.2 19.8 35.2\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"0.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M5 46.6 H18.6\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"0.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g>", "purses_w": "<g transform=\"translate(3 3)\"><path d=\"M10 27 H54 V52 Q54 54 52 54 H12 Q10 54 10 52 Z\" fill=\"#A3643A\" opacity=\"0.85\"/></g><path d=\"M13.5 27 C11 8 53 8 50.5 27\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"2.6 1.4\"/><path d=\"M13.5 27 C11 8 53 8 50.5 27\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"0.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><clipPath id=\"rqB\"><path d=\"M10 27 H54 V52 Q54 54 52 54 H12 Q10 54 10 52 Z\"/></clipPath><path d=\"M-20 27 L7 54 M7 27 L-20 54 M-12 27 L15 54 M15 27 L-12 54 M-4 27 L23 54 M23 27 L-4 54 M4 27 L31 54 M31 27 L4 54 M12 27 L39 54 M39 27 L12 54 M20 27 L47 54 M47 27 L20 54 M28 27 L55 54 M55 27 L28 54 M36 27 L63 54 M63 27 L36 54 M44 27 L71 54 M71 27 L44 54 M52 27 L79 54 M79 27 L52 54 \" clip-path=\"url(#rqB)\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"0.95\"/><path d=\"M10 27 H54 V52 Q54 54 52 54 H12 Q10 54 10 52 Z\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M10 27 H54 V42 Q54 44.5 51.5 44.5 H12.5 Q10 44.5 10 42 Z\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"28.5\" y=\"41.5\" width=\"7\" height=\"6\" rx=\"1.4\" fill=\"#F7F2EA\" stroke=\"#2A1E17\" stroke-width=\"1.2\"/><circle cx=\"32\" cy=\"44.5\" r=\"1\" fill=\"#2A1E17\"/>", "purses_m": "<g transform=\"translate(3 3)\"><path d=\"M8 25 H56 V52 Q56 54.5 53.5 54.5 H10.5 Q8 54.5 8 52 Z\" fill=\"#A3643A\" opacity=\"0.85\"/></g><path d=\"M25 25 V20.6 Q25 17.6 28 17.6 H36 Q39 17.6 39 20.6 V25\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M8 25 H56 V52 Q56 54.5 53.5 54.5 H10.5 Q8 54.5 8 52 Z\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M8 34.5 Q32 38 56 34.5\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M19 35.6 V45 M45 35.6 V45\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"16.6\" y=\"41.6\" width=\"4.8\" height=\"4.4\" rx=\".6\" fill=\"#F7F2EA\" stroke=\"#2A1E17\" stroke-width=\"1\"/><rect x=\"42.6\" y=\"41.6\" width=\"4.8\" height=\"4.4\" rx=\".6\" fill=\"#F7F2EA\" stroke=\"#2A1E17\" stroke-width=\"1\"/><path d=\"M8 49.6 H56\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"0.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>", "watches": "<g transform=\"translate(3 3)\"><path d=\"M26 8 H38 L37 20.6 H27 Z\" fill=\"#A3643A\" opacity=\"0.85\"/></g><g transform=\"translate(3 3)\"><path d=\"M27 43.4 H37 L38 56 H26 Z\" fill=\"#A3643A\" opacity=\"0.85\"/></g><g transform=\"translate(3 3)\"><path d=\"M32 20 A12 12 0 1 1 31.99 20 Z\" fill=\"#A3643A\" opacity=\"0.85\"/></g><path d=\"M26 8 H38 L37 20.6 H27 Z\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M27 43.4 H37 L38 56 H26 Z\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"32\" cy=\"32\" r=\"12\" fill=\"#F7F2EA\" stroke=\"#2A1E17\" stroke-width=\"1.4\"/><circle cx=\"32\" cy=\"32\" r=\"9.4\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\".8\"/><path d=\"M32 32 V25.6 M32 32 L36.4 34.2\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"32\" cy=\"32\" r=\"1\" fill=\"#2A1E17\"/><path d=\"M44 30.4 H46.4 V33.6 H44\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"32\" cy=\"49.6\" r=\"0.9\" fill=\"#2A1E17\"/><circle cx=\"32\" cy=\"52.6\" r=\"0.9\" fill=\"#2A1E17\"/>", "sunglasses": "<path d=\"M5 25 C5 21.5 10 20.8 17 21.2 C24 21.6 28.5 23 28.8 26.5 C29.2 33 25.6 39.6 18.6 40 C10.6 40.4 5.6 33.6 5 25 Z\" fill=\"#A3643A\" opacity=\"0.85\"/><path d=\"M59 25 C59 21.5 54 20.8 47 21.2 C40 21.6 35.5 23 35.2 26.5 C34.8 33 38.4 39.6 45.4 40 C53.4 40.4 58.4 33.6 59 25 Z\" fill=\"#A3643A\" opacity=\"0.85\"/><path d=\"M5 25 C5 21.5 10 20.8 17 21.2 C24 21.6 28.5 23 28.8 26.5 C29.2 33 25.6 39.6 18.6 40 C10.6 40.4 5.6 33.6 5 25 Z\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M59 25 C59 21.5 54 20.8 47 21.2 C40 21.6 35.5 23 35.2 26.5 C34.8 33 38.4 39.6 45.4 40 C53.4 40.4 58.4 33.6 59 25 Z\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M28.8 26 C30.6 23.8 33.4 23.8 35.2 26\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M5 24.5 L2.6 20.6 M59 24.5 L61.4 20.6\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M10 27.5 C10.6 31 12.6 33.4 15.4 34.6 M48.6 34.6 C51.4 33.4 53.4 31 54 27.5\" fill=\"none\" stroke=\"#F7F2EA\" stroke-width=\"1.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>", "belts": "<g transform=\"translate(3 3)\"><path d=\"M4 27.5 H50 Q57 27.5 57 32 Q57 36.5 50 36.5 H4 Z\" fill=\"#A3643A\" opacity=\"0.85\"/></g><path d=\"M4 27.5 H50 Q57 27.5 57 32 Q57 36.5 50 36.5 H4 Z\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"12.5\" y=\"23\" width=\"11\" height=\"18\" rx=\"2\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.8\"/><path d=\"M12.5 32 H21\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"33\" cy=\"32\" r=\"1.1\" fill=\"#2A1E17\"/><circle cx=\"39\" cy=\"32\" r=\"1.1\" fill=\"#2A1E17\"/><circle cx=\"45\" cy=\"32\" r=\"1.1\" fill=\"#2A1E17\"/><path d=\"M27 27.5 V36.5\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>", "jewelry": "<g transform=\"translate(3 3)\"><path d=\"M32 34 C27.6 39.4 27.6 45.6 32 48.4 C36.4 45.6 36.4 39.4 32 34 Z\" fill=\"#A3643A\" opacity=\"0.85\"/></g><path d=\"M13 10 C13 33 51 33 51 10\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"1.6 1.8\"/><path d=\"M13 10 C13 33 51 33 51 10\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"0.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M32 29.6 V34\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M32 34 C27.6 39.4 27.6 45.6 32 48.4 C36.4 45.6 36.4 39.4 32 34 Z\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M30.6 39.6 C30.2 41.6 30.6 43.6 31.8 45\" fill=\"none\" stroke=\"#F7F2EA\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>", "wallets": "<g transform=\"translate(3 3)\"><path d=\"M10 19.5 H52 Q55 19.5 55 22.5 V47.5 Q55 50.5 52 50.5 H10 Q7 50.5 7 47.5 V22.5 Q7 19.5 10 19.5 Z\" fill=\"#A3643A\" opacity=\"0.85\"/></g><path d=\"M10 19.5 H52 Q55 19.5 55 22.5 V47.5 Q55 50.5 52 50.5 H10 Q7 50.5 7 47.5 V22.5 Q7 19.5 10 19.5 Z\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M39 29.5 H56 V41.5 H39 Q36 41.5 36 38.5 V32.5 Q36 29.5 39 29.5 Z\" fill=\"#F7F2EA\" stroke=\"#2A1E17\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><circle cx=\"41.6\" cy=\"35.5\" r=\"2.2\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1.2\"/><path d=\"M12 25 H30 M12 29.5 H28\" fill=\"none\" stroke=\"#2A1E17\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"};
function riso(k, sz) { return RISO[k] ? '<svg viewBox="0 0 64 64" width="' + sz + '" height="' + sz + '" aria-hidden="true" shape-rendering="geometricPrecision" style="overflow:visible">' + RISO[k] + '</svg>' : ico(k, sz, 1.3); }
var GCATS = ['tops', 'bottoms', 'jackets', 'shoes', 'purses'];
var ARM_BAG = "<svg viewBox=\"4 4 56 54\" width=\"128\" height=\"124\" aria-hidden=\"true\" shape-rendering=\"geometricPrecision\"><defs><linearGradient id=\"gLeather\" x1=\"0\" x2=\"0\" y1=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#B57446\"/><stop offset=\"1\" stop-color=\"#874D2A\"/></linearGradient><clipPath id=\"cBag\"><path d=\"M10 27 H54 V52 Q54 54 52 54 H12 Q10 54 10 52 Z\"/></clipPath></defs><ellipse cx=\"32\" cy=\"55.2\" rx=\"22\" ry=\"1.6\" fill=\"#2A1E17\" opacity=\".18\"/><path d=\"M13.5 27 C11 8 53 8 50.5 27\" fill=\"none\" stroke=\"#4A3626\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"2.4 1.3\"/><path d=\"M13.5 27 C11 8 53 8 50.5 27\" fill=\"none\" stroke=\"#8E7458\" stroke-width=\"0.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M10 27 H54 V52 Q54 54 52 54 H12 Q10 54 10 52 Z\" fill=\"url(#gLeather)\"/><g clip-path=\"url(#cBag)\"><path d=\"M-19.4 27 L7.600000000000001 54 M7.600000000000001 27 L-19.4 54 M-11.4 27 L15.600000000000001 54 M15.600000000000001 27 L-11.4 54 M-3.4 27 L23.6 54 M23.6 27 L-3.4 54 M4.6 27 L31.6 54 M31.6 27 L4.6 54 M12.6 27 L39.6 54 M39.6 27 L12.6 54 M20.6 27 L47.6 54 M47.6 27 L20.6 54 M28.6 27 L55.6 54 M55.6 27 L28.6 54 M36.6 27 L63.6 54 M63.6 27 L36.6 54 M44.6 27 L71.6 54 M71.6 27 L44.6 54 M52.6 27 L79.6 54 M79.6 27 L52.6 54 \" fill=\"none\" stroke=\"#C98B5A\" stroke-width=\"0.45\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\".7\"/><path d=\"M-20 27 L7 54 M7 27 L-20 54 M-12 27 L15 54 M15 27 L-12 54 M-4 27 L23 54 M23 27 L-4 54 M4 27 L31 54 M31 27 L4 54 M12 27 L39 54 M39 27 L12 54 M20 27 L47 54 M47 27 L20 54 M28 27 L55 54 M55 27 L28 54 M36 27 L63 54 M63 27 L36 54 M44 27 L71 54 M71 27 L44 54 M52 27 L79 54 M79 27 L52 54 \" fill=\"none\" stroke=\"#6A3A1E\" stroke-width=\"0.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><path d=\"M10 44.5 H54 V46.3 H10 Z\" fill=\"#2A1E17\" opacity=\".18\"/><path d=\"M10 27 H54 V52 Q54 54 52 54 H12 Q10 54 10 52 Z\" fill=\"none\" stroke=\"#3A2414\" stroke-width=\"0.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M10 27 H54 V42 Q54 44.5 51.5 44.5 H12.5 Q10 44.5 10 42 Z\" fill=\"none\" stroke=\"#3A2414\" stroke-width=\"0.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"28.2\" y=\"41.2\" width=\"7.6\" height=\"6.4\" rx=\"1.5\" fill=\"#EFE6D8\" stroke=\"#6E3F22\" stroke-width=\"1\"/><circle cx=\"32\" cy=\"44.4\" r=\"1.2\" fill=\"#A3643A\"/><path d=\"M13 29.5 C20 28.8 28 28.6 36 29\" fill=\"none\" stroke=\"#E2A878\" stroke-width=\"0.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\".5\"/></svg>";
var ARM_SHOES = "<svg viewBox=\"0 4 132 54\" width=\"244\" height=\"100\" aria-hidden=\"true\" shape-rendering=\"geometricPrecision\"><ellipse cx=\"34\" cy=\"55.4\" rx=\"27\" ry=\"1.5\" fill=\"#2A1E17\" opacity=\".16\"/><ellipse cx=\"98\" cy=\"55.4\" rx=\"30\" ry=\"1.5\" fill=\"#2A1E17\" opacity=\".16\"/><g><defs><linearGradient id=\"gPat\" x1=\"0\" x2=\"1\" y1=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#4A3426\"/><stop offset=\".55\" stop-color=\"#2A1E17\"/><stop offset=\"1\" stop-color=\"#1A110B\"/></linearGradient></defs><path d=\"M15.7 9.1 C11 10.5 6 14.5 4.9 19.5 C4.3 22.5 4.6 25.5 5.5 28 C6 29.2 6.4 30 6.6 30.8 L7.5 54.7 H8.9 L9.1 33.5 C9.3 31.2 10.6 29.8 12.6 29.9 C16.5 30.2 19 33 21.5 37.5 C24 42 27.5 47.5 33 50.2 C37 52 42 52.8 48 52.9 C53 53 57 52.8 59.6 51.8 C61.2 51.1 61.2 49.4 59.6 48.9 C56 48.2 51 48 47 46.7 C43 45.2 40 42.5 37 39 C33.5 35 30.5 31.6 27.8 29.2 C25.5 27 23.6 24.5 22 21.6 C19.8 17.6 17.8 13 15.7 9.1 Z\" fill=\"url(#gPat)\"/><path d=\"M16.4 10.2 C19 15 21 19.6 24 24 C26.6 27.6 29.4 30 27 28.6 C23 26 19.5 18 16.4 10.2 Z\" fill=\"#EFE6D8\" opacity=\".9\"/><path d=\"M14 13 C10 15.5 7.4 19.5 7 24\" fill=\"none\" stroke=\"#EFE6D8\" stroke-width=\"0.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\".45\"/><path d=\"M36 40.5 C41 45 47 47.6 55 49\" fill=\"none\" stroke=\"#EFE6D8\" stroke-width=\"0.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\".4\"/><path d=\"M12.6 29.9 C16.5 30.2 19 33 21.5 37.5 C24 42 27.5 47.5 33 50.2 C37 52 42 52.8 48 52.9 C53 53 57 52.8 59.6 51.8\" fill=\"none\" stroke=\"#A3643A\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M15.7 9.1 C11 10.5 6 14.5 4.9 19.5 C4.3 22.5 4.6 25.5 5.5 28 C6 29.2 6.4 30 6.6 30.8 L7.5 54.7 H8.9 L9.1 33.5 C9.3 31.2 10.6 29.8 12.6 29.9 C16.5 30.2 19 33 21.5 37.5 C24 42 27.5 47.5 33 50.2 C37 52 42 52.8 48 52.9 C53 53 57 52.8 59.6 51.8 C61.2 51.1 61.2 49.4 59.6 48.9 C56 48.2 51 48 47 46.7 C43 45.2 40 42.5 37 39 C33.5 35 30.5 31.6 27.8 29.2 C25.5 27 23.6 24.5 22 21.6 C19.8 17.6 17.8 13 15.7 9.1 Z\" fill=\"none\" stroke=\"#1A110B\" stroke-width=\"0.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g transform=\"translate(66 0) translate(32 54.8) scale(1.12) translate(-32.6 -48.3)\"><defs><linearGradient id=\"gCog\" x1=\"0\" x2=\"0\" y1=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#A9683C\"/><stop offset=\"1\" stop-color=\"#6E3F22\"/></linearGradient></defs><path d=\"M5 44.6 C4.4 40 5 36.4 6.8 34.2 C7.6 33.4 8.8 33.4 10 34 C13 35 16.6 34.4 20 33.4 C22.4 32.6 24.4 31.6 26 31.4 C28.4 31.2 30.8 33.4 33 35.6 C37 38.6 42 40.4 47 41.8 C52 43.2 57 44.2 59.4 45.2 C60.4 45.6 60.6 46.2 60.2 46.4 H26 C22.6 46.4 20.4 45 18 44.6 Z\" fill=\"url(#gCog)\"/><path d=\"M18 44.6 C20.4 45 22.6 46.4 26 46.4 H60.2 C60.9 46.6 60.9 47.6 60 47.9 C58 48.3 54 48.3 50 48.3 H31 C27 48.3 23 47.3 20.2 45.9 H18.6 V48.3 H5.4 C4.8 48.3 4.6 47.9 4.6 47.3 V44.6 Z\" fill=\"#2A1E17\"/><path d=\"M37 38.6 C43 40.6 50 42.4 56.6 44\" fill=\"none\" stroke=\"#E2A878\" stroke-width=\"0.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\".55\"/><path d=\"M19.8 36.2 C23.4 35.4 27.4 35.2 31.2 36.8\" fill=\"none\" stroke=\"#3A2414\" stroke-width=\"0.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M20.6 33.0 L21.5 35.800000000000004 M22.4 32.199999999999996 L23.299999999999997 35.0 M24.2 31.5 L25.099999999999998 34.3 M26.2 31.3 L27.099999999999998 34.1 M28.2 32.099999999999994 L29.099999999999998 34.9\" fill=\"none\" stroke=\"#EFE6D8\" stroke-width=\"0.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M33 35.8 C31.4 39.6 29 43.2 25.6 46.2\" fill=\"none\" stroke=\"#3A2414\" stroke-width=\"0.65\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M7.4 36 C11 36.8 15.6 36.2 19.8 35.2\" fill=\"none\" stroke=\"#3A2414\" stroke-width=\"0.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M5 46.6 H18.6\" fill=\"none\" stroke=\"#5A4636\" stroke-width=\"0.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M5 44.6 C4.4 40 5 36.4 6.8 34.2 C7.6 33.4 8.8 33.4 10 34 C13 35 16.6 34.4 20 33.4 C22.4 32.6 24.4 31.6 26 31.4 C28.4 31.2 30.8 33.4 33 35.6 C37 38.6 42 40.4 47 41.8 C52 43.2 57 44.2 59.4 45.2 C60.4 45.6 60.6 46.2 60.2 46.4 H26 C22.6 46.4 20.4 45 18 44.6 Z\" fill=\"none\" stroke=\"#1A110B\" stroke-width=\"0.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M18 44.6 C20.4 45 22.6 46.4 26 46.4 H60.2 C60.9 46.6 60.9 47.6 60 47.9 C58 48.3 54 48.3 50 48.3 H31 C27 48.3 23 47.3 20.2 45.9 H18.6 V48.3 H5.4 C4.8 48.3 4.6 47.9 4.6 47.3 V44.6 Z\" fill=\"none\" stroke=\"#1A110B\" stroke-width=\"0.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g></svg>";
var armSeen = false;
var S = { lb: null, C: { method: '', place: '', name: '', email: '', phone: '', note: '' }, cartErr: {}, sending: false, sent: null, fail: false, how: { step: 0, branch: 'in', method: 'pickup' }, reply: { ref: '', choice: '', email: '', msg: '', err: {}, done: '', sending: false, fail: false }, popCart: null, menuAcc: false, menuAnim: false, sheetAnim: false, popId: null, bump: false, mega: false, menu: false, sheet: null, sort: 'new', size: '', favCat: 'all', booked: null, copied: false, errors: {}, form: { name: '', email: '', phone: '', date: '', time: '', note: '' }, q: '' };

function t(k) { var v = T[lang][k]; return v === undefined ? T.en[k] : v; }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function ico(name, size, sw, fill) {
  var body = (ICONS[name] || '').replace(/__W2__/g, String((sw || 1.5) / 0.46));
  if (name === 'accessories') body = body.replace(/<g transform="([^"]+)" stroke-width="([^"]+)">/g, '<g transform="$1" stroke-width="$2"><g class="mini">').replace(/<\/g>/g, '</g></g>');
  return '<span class="ico" aria-hidden="true"><svg class="ic ic-' + name + '" viewBox="0 0 24 24" width="' + size + '" height="' + size + '" fill="' + (fill || 'none') + '" stroke="currentColor" stroke-width="' + (sw || 1.5) + '" stroke-linecap="round" stroke-linejoin="round">' + body + '</svg></span>';
}
function isFav(id) { return favs.indexOf(id) > -1; }
function isInCart(id) { return cart.indexOf(id) > -1; }
function saveCart() { store('mm_cart', JSON.stringify(cart)); }

var T4 = {
  en: {
    outBadge: 'Sold out', orderIt: 'We can order it', orderItBtn: 'Order it for me',
    outT: 'Not in stock right now', outP: 'We can order this piece for you. Add it to your cart like any other piece and we confirm availability, price and delay in the email we send you.',
    specialTag: 'Special order', specialMeta: 'We order it for you',
    cartSpecial: 'Special order: we confirm availability, price and delay in your email.',
    sentCartP2: function (e) { return 'Thank you. A confirmation is on its way to ' + e + ' (check your spam folder if you do not see it). We will email you your final price.'; },
    goneAsk: 'Ask us to find it',
    faqOut: ['What if a piece is sold out?', 'Tell us anyway. We can often order it for you. Add it to your cart as a special order and we confirm availability, price and delay in your email. You decide after that.']
  },
  fr: {
    outBadge: 'Épuisé', orderIt: 'Nous pouvons la commander', orderItBtn: 'Commandez-la pour moi',
    outT: 'Pas en stock pour le moment', outP: 'Nous pouvons commander cette pièce pour vous. Ajoutez-la au panier comme les autres et nous confirmons la disponibilité, le prix et le délai dans le courriel que nous vous envoyons.',
    specialTag: 'Commande spéciale', specialMeta: 'Nous la commandons pour vous',
    cartSpecial: 'Commande spéciale : nous confirmons la disponibilité, le prix et le délai dans votre courriel.',
    sentCartP2: function (e) { return 'Merci. Une confirmation est en route vers ' + e + ' (vérifiez vos courriels indésirables au besoin). Nous vous enverrons votre prix final.'; },
    goneAsk: 'Demandez-nous de la trouver',
    faqOut: ['Et si une pièce est épuisée?', 'Dites-le-nous quand même. Nous pouvons souvent la commander pour vous. Ajoutez-la au panier comme commande spéciale et nous confirmons la disponibilité, le prix et le délai dans votre courriel. Vous décidez ensuite.']
  }
};
['en', 'fr'].forEach(function (l) { for (var k in T4[l]) T[l][k] = T4[l][k]; T[l].faq = T[l].faq.concat([T4[l].faqOut]); });
T.en.faq.splice(1, 0, ['What do the $ signs mean?', 'They give you an idea of the price before you ask. $ is our lower price range, $$ the middle and $$$ the higher range. Send a request and we reply with the exact price.']);
T.fr.faq.splice(1, 0, ['Que veulent dire les signes $?', 'Ils donnent une idée du prix avant de demander. $ correspond à notre gamme de prix plus basse, $$ à la gamme moyenne et $$$ à la plus élevée. Envoyez une demande et nous répondons avec le prix exact.']);
function isOut(it) { return it && it.status === 'out'; }
function toggleCart(id) { var i = cart.indexOf(id); if (i > -1) cart.splice(i, 1); else cart.push(id); saveCart(); }
function toggleFav(id) { var i = favs.indexOf(id); if (i > -1) favs.splice(i, 1); else favs.push(id); store('mm_favs', JSON.stringify(favs)); }
function byId(id) { for (var i = 0; i < ITEMS.length; i++) if (ITEMS[i].id === id) return ITEMS[i]; return null; }
function itemLabel(it) { return it.id + ' ' + [it.brand, it.name].filter(Boolean).join(' ') + (it.size ? ' (' + (lang === 'fr' ? 'taille ' : 'size ') + it.size + ')' : ''); }
function catLabel(it) { return t(it.sub || it.cat); }
function plural(n) { return n + ' ' + (n === 1 ? t('piece') : t('pieces')); }
function igUrl() { return CONFIG.instagram ? 'https://ig.me/m/' + encodeURIComponent(CONFIG.instagram) : ''; }
function route() {
  var h = (location.hash || '').replace(/^#\/?/, '').split('/').map(decodeURIComponent);
  if (!h[0]) return { n: 'home' };
  if (h[0] === 'c') return { n: 'cat', cat: h[1] || 'all', sub: h[2] || '' };
  if (h[0] === 'p') return { n: 'item', id: h[1] };
  if (h[0] === 'reply') return { n: 'reply', ref: h[1] || '' };
  if (h[0] === 'account') return { n: 'account', sub: h[1] || '', ref: h[2] || '' };
  if (h[0] === 'admin') return { n: 'admin', sub: h[1] || '', ref: h[2] || '' };
  if (h[0] === 'create') return { n: 'create', claim: h[1] || '' };
  if (h[0] === 'reset') return { n: 'reset', token: h[1] || '' };
  if (['favourites', 'search', 'book', 'privacy', 'cart', 'how'].indexOf(h[0]) > -1) return { n: h[0] };
  return { n: '404' };
}

/* ---------- pieces ---------- */
function photoOf(it, big) {
  if (it.photos && it.photos[0]) return '<img src="assets/items/' + esc(it.photos[0]) + '" alt="' + esc(it.brand + ' ' + it.name) + '" loading="lazy">';
  return '<span style="color:var(--caramel)">' + ico(it.sub || it.cat, big ? 120 : 64, 1) + '</span>';
}
function lvlOf(it) { var n = +it.level; return n >= 1 && n <= 3 ? n : 0; }
function lvlLabel(n) { return t('lvlLbl') + ': ' + new Array(n + 1).join('$') + ' · ' + t('lvlWord')[n - 1]; }
function ptag(n) {
  var h = 22, w = 46 + 10 * n, k = h * 0.34, cx = k + 5;
  var d = 'M' + (k + 1) + ' 2 C' + (w * 0.45) + ' 0.8 ' + (w * 0.78) + ' 2.6 ' + (w - 2.5) + ' 1.6 C' + (w - 1) + ' ' + (h * 0.4) + ' ' + (w - 3) + ' ' + (h * 0.7) + ' ' + (w - 2) + ' ' + (h - 1.5) +
    ' C' + (w * 0.6) + ' ' + (h - 0.4) + ' ' + (w * 0.3) + ' ' + (h - 2.4) + ' ' + (k + 1) + ' ' + (h - 1.8) + ' L1.8 ' + (h - k) + ' C1.2 ' + (h * 0.6) + ' 2.4 ' + (h * 0.4) + ' 1.6 ' + k + ' Z';
  return '<span class="ptag" style="width:' + w + 'px;height:' + h + 'px"><svg width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true" shape-rendering="geometricPrecision">' +
    '<path d="' + d + '" fill="#F7F2EA" stroke="#A3643A" stroke-width="2.2" stroke-linejoin="round"/><circle cx="' + cx + '" cy="' + (h / 2) + '" r="2.6" fill="none" stroke="#A3643A" stroke-width="1.4"/>' +
    '<path d="M' + cx + ' ' + (h / 2) + ' C' + (cx - 6) + ' ' + (h / 2 - 10) + ' ' + (cx - 12) + ' ' + (h / 2 - 4) + ' ' + (cx - 16) + ' ' + (h / 2 - 12) + '" stroke="#A3643A" stroke-width="1" fill="none"/></svg>' +
    '<span class="ptag-s" style="margin-left:' + (cx + 8) + 'px">' + new Array(n + 1).join('$') + '</span></span>';
}
function ptagHang(n) {
  var h = 22, w = 46 + 10 * n, top = 22, cx = h * 0.34 + 5;
  return '<span class="ptag-h" role="img" aria-label="' + lvlLabel(n) + '"><span class="ptag-sw" style="width:' + h + 'px;height:' + (w + top) + 'px">' +
    '<svg class="ptag-str" width="' + h + '" height="' + (top + cx) + '" viewBox="0 0 ' + h + ' ' + (top + cx) + '" aria-hidden="true"><path d="M' + (h / 2) + ' 0 C' + (h / 2 - 4) + ' ' + (top * 0.4) + ' ' + (h / 2 + 5) + ' ' + (top * 0.7) + ' ' + (h / 2) + ' ' + (top + cx) + '" stroke="#5A4636" stroke-width="1" fill="none"/></svg>' +
    '<span class="ptag-rot" style="top:' + top + 'px;width:' + w + 'px;height:' + h + 'px;transform:translateX(' + h + 'px) rotate(90deg)">' + ptag(n) + '</span></span></span>';
}
function card(it) {
  var on = isFav(it.id), inC = isInCart(it.id);
  return '<article class="card"><a class="open" href="#/p/' + encodeURIComponent(it.id) + '"><span class="ph">' + photoOf(it) + (isOut(it) ? '<span class="new out">' + t('outBadge') + '</span>' : it.sale ? '<span class="new sale">' + t('saleBadge') + '</span>' : it.isNew ? '<span class="new">' + t('new') + '</span>' : '') + '</span>' +
    '<span class="brand">' + esc(it.brand) + '</span><span class="pname"><span>' + esc(it.name) + '</span>' + (lvlOf(it) ? '<span class="ptag-in" role="img" aria-label="' + lvlLabel(lvlOf(it)) + '">' + ptag(lvlOf(it)) + '</span>' : '') + '</span>' +
    '<span class="meta">' + esc(it.size) + ((it.cond || it.condition) ? ' · ' + esc(it.cond ? t('c_' + it.cond) : it.condition) : '') + '<br>' + (isOut(it) ? '<em class="special-tag">' + t('orderIt') + '</em>' : t('priceReq')) + '</span></a>' +
    '<button class="heart" data-act="fav" data-id="' + esc(it.id) + '" aria-pressed="' + on + '" aria-label="' + (on ? t('removeFav') : t('addFav')) + ': ' + esc(it.name) + '" style="color:' + (on ? 'var(--caramel)' : 'var(--espresso)') + '">' + ico('heart', 22, 1.6, on ? 'currentColor' : 'none') + '</button>' +
    '<button class="ask cartbtn' + (inC ? ' in' : '') + '" data-act="cart" data-id="' + esc(it.id) + '" aria-pressed="' + inC + '">' + (inC ? ico('check', 16, 1.8) + ' ' + t('inCart') : ico('bag', 16, 1.5) + ' ' + t(isOut(it) ? 'orderItBtn' : 'addCart')) + '</button></article>';
}
function grid(list) { return '<div class="grid">' + list.map(card).join('') + '</div>'; }
function empty(title, body) {
  return '<div class="empty"><span style="color:var(--caramel)">' + ico('all', 40, 1.2) + '</span><h2 class="serif" style="margin:0;font-size:30px">' + title + '</h2><p class="muted">' + body + '</p><button class="btn" data-act="ask-general">' + t('tellUs') + '</button></div>';
}
function looking() {
  return '<div class="looking"><div><h2>' + t('lookingT') + '</h2><p>' + t('lookingP') + '</p></div><button class="btn" data-act="ask-general">' + t('tellUs') + '</button></div>';
}

/* ---------- layout ---------- */
function logo(light) {
  if (!light) return '<a class="logo" href="#/" aria-label="MtlMaison"><img class="logo-img" src="assets/mtlmaison-name.png" alt="MtlMaison" width="132" height="40"></a>';
  return '<a class="logo" href="#/" aria-label="MtlMaison"><span class="mm rev" style="width:44px;height:44px;font-size:26px"><span>M</span><span>M</span></span><span class="serif" style="font-size:26px;color:var(--linen)">MtlMaison</span></a>';
}
function langBtn() { return '<button class="lang" data-act="lang" aria-label="' + t('langLbl') + '">' + t('langBtn') + '</button>'; }
function favBtn() {
  return '<a class="icon-btn" href="#/favourites" aria-label="' + t('favourites') + (favs.length ? ' (' + favs.length + ')' : '') + '">' + ico('heart', 24) + (favs.length ? '<span class="badge">' + favs.length + '</span>' : '') + '</a>';
}
function header(r) {
  var cur = r.n === 'cat' ? r.cat : (r.n === 'item' && byId(r.id) ? byId(r.id).cat : '');
  var nav = '<a href="#/c/new"' + (cur === 'new' ? ' aria-current="page"' : '') + '>' + t('new') + '</a>';
  CATS.forEach(function (c) {
    if (c === 'accessories') nav += '<button data-act="mega" aria-expanded="' + S.mega + '" aria-controls="mega">' + t(c) + ico('chevron', 14, 1.6) + '</button>';
    else nav += '<a href="#/c/' + c + '"' + (cur === c ? ' aria-current="page"' : '') + '>' + t(c) + '</a>';
  });
  nav += '<a href="#/c/all"' + (cur === 'all' ? ' aria-current="page"' : '') + '>' + t('all') + '</a>';
  var mega = '';
  if (S.mega) {
    mega = '<div class="mega" id="mega">' + SUBS.map(function (s, k) { return '<a class="fx" style="--i:' + k + '" href="#/c/accessories/' + s + '"><span style="color:var(--caramel)">' + ico(s, 40, 1.2) + '</span>' + t(s) + '</a>'; }).join('') + '</div>';
  }
  return '<div class="topbar">' + t('topbar') + '</div><header class="site">' +
    '<div class="hdr"><div class="hdr-side">' + langBtn() + '</div>' + logo() + '<div class="hdr-side end"><a class="icon-btn" href="#/search" aria-label="' + t('search') + '">' + ico('search', 24) + '</a><a class="icon-btn" href="#/account" aria-label="' + pt('space') + '">' + ico('user', 24) + '</a>' + favBtn() + cartBtn() + '</div></div>' +
    '<div class="hdr-m"><button class="icon-btn burger" data-act="menu" aria-label="' + t('menu') + '"><span class="bl"></span><span class="bl"></span><span class="bl"></span></button>' + logo() + '<span style="display:flex">' + '<a class="icon-btn" href="#/search" aria-label="' + t('search') + '">' + ico('search', 24) + '</a><a class="icon-btn" href="#/account" aria-label="' + pt('space') + '">' + ico('user', 24) + '</a>' + favBtn() + cartBtn() + '</span></div>' +
    '<nav class="catnav" aria-label="' + t('shop') + '">' + nav + '</nav>' + mega + '</header>';
}
function mobileMenu(still) {
  if (!S.menu) return '';
  var n = 0;
  function li(href, icon, label) { return '<a href="' + href + '" class="fx" style="--i:' + (n++) + '">' + ico(icon, 26, 1.3) + '<span>' + label + '</span></a>'; }
  var links = li('#/c/new', 'new', t('new'));
  CATS.forEach(function (c) {
    if (c === 'accessories') {
      links += '<div class="menu-acc' + (S.menuAcc ? ' open' : '') + '" style="--i:' + (n++) + '"><button class="fx acc-btn" data-act="menu-acc" aria-expanded="' + !!S.menuAcc + '" aria-controls="acc-sub">' + ico('accessories', 26, 1.3) + '<span>' + t('accessories') + '</span><span class="chev">' + ico('chevron', 20, 1.6) + '</span></button>' +
        '<div class="acc-sub" id="acc-sub"><div class="acc-in"><a href="#/c/accessories" class="fx" style="--j:0">' + ico('accessories', 24, 1.3) + '<span>' + t('all') + '</span></a>' +
        SUBS.map(function (s, k) { return '<a href="#/c/accessories/' + s + '" class="fx" style="--j:' + (k + 1) + '">' + ico(s, 24, 1.3) + '<span>' + t(s) + '</span></a>'; }).join('') + '</div></div></div>';
    } else links += li('#/c/' + c, c, t(c));
  });
  links += li('#/c/all', 'all', t('all')) + li('#/favourites', 'heart', t('favourites')) + li('#/cart', 'bag', t('cart')) + li('#/how', 'clock', t('howNav')) + li('#/book', 'calendar', t('bookVisit'));
  return '<div class="menu' + (still ? ' still' : '') + '" role="dialog" aria-modal="true" aria-label="' + t('menu') + '"><div class="menu-head"><span class="mm menu-mm" style="width:56px;height:56px;font-size:32px" aria-hidden="true"><span>M</span><span>M</span></span><span style="display:flex">' + langBtn() + '<button class="icon-btn" data-act="menu-close" aria-label="' + t('close') + '">' + ico('close', 26) + '</button></span></div><div class="menu-list">' + links + '</div></div>';
}
function footer() {
  var c = CONFIG, contact = '';
  if (c.instagram) contact += '<a href="https://instagram.com/' + esc(c.instagram) + '" target="_blank" rel="noopener">Instagram</a>';
  if (c.tiktok) contact += '<a href="https://tiktok.com/@' + esc(c.tiktok) + '" target="_blank" rel="noopener">TikTok</a>';
  if (c.email) contact += '<a href="mailto:' + esc(c.email) + '">' + t('contactUs') + '</a>';
  if (c.phone) contact += '<a href="tel:' + esc(c.phone) + '">' + esc(c.phone) + '</a>';
  var hrs = c.hours && c.hours[lang] ? '<div><p class="lbl">' + t('hoursL') + '</p><span>' + esc(c.hours[lang]) + '</span></div>' : '';
  return '<footer class="site"><div class="wrap foot"><div class="foot-top"><div class="foot-brand">' + logo(true) + '</div><div class="foot-cols">' +
    '<div><p class="lbl">' + t('shopL') + '</p><a href="#/c/new">' + t('new') + '</a><a href="#/c/all">' + t('all') + '</a><a href="#/favourites">' + t('favourites') + '</a><a href="#/cart">' + t('cart') + '</a><a href="#/how">' + t('howNav') + '</a><a href="#/book">' + t('bookVisit') + '</a></div>' +
    '<div><p class="lbl">' + t('contactL') + '</p>' + contact + '</div>' + hrs + '</div></div>' +
    '<p class="copy"><span>© ' + new Date().getFullYear() + ' ' + t('rights') + '</span><a href="#/privacy">' + t('privLink') + '</a></p></div></footer>';
}
function crumbs(parts) {
  return '<nav class="crumbs" aria-label="Breadcrumb"><a href="#/">' + (lang === 'fr' ? 'Accueil' : 'Home') + '</a>' + parts.map(function (p) { return ' / ' + (p[1] ? '<a href="' + p[1] + '">' + p[0] + '</a>' : '<span aria-current="page">' + p[0] + '</span>'); }).join('') + '</nav>';
}


/* ---------- the armoire (desktop homepage) ---------- */
function armoire() {
  var g = ['tops', 'jackets', 'bottoms'].map(function (c, i) {
    return '<button type="button" class="arm-g" data-arm="g" data-cat="' + c + '" data-i="' + i + '" aria-label="' + t(c) + '"><svg viewBox="0 0 160 260" aria-hidden="true">' + GARM[c] + '</svg>' +
      '<span class="arm-hot" aria-hidden="true"><span>+</span></span><span class="arm-label"><span class="pl" aria-hidden="true">+</span>' + t(c + '_arm') + '</span><span class="arm-hint">' + t('armTake') + '</span></button>';
  }).join('');
  var peek = { 'new': ['tops', 'new', 'purses'], classics: ['purses', 'star', 'shoes'], sale: ['jackets', 'tag', 'bottoms'] };
  var dIco = { 'new': 'new', classics: 'star', sale: 'tag' };
  var d = ['new', 'classics', 'sale'].map(function (c) {
    return '<div class="arm-d" data-cat="' + c + '">' +
      '<button type="button" class="arm-front" data-arm="d" data-cat="' + c + '" aria-label="' + t(c) + ' · ' + t('armPull') + '"><span class="plate">' + ico(dIco[c], 18, 1.4) + '<span>' + t(c) + '</span></span><span class="knob" aria-hidden="true"></span></button></div>';
  }).join('');
  var acc = '<div class="arm-d arm-acc" data-cat="accessories"><button type="button" class="arm-front" data-arm="d" data-cat="accessories" aria-label="' + t('armPullAcc') + '">' +
    '<span class="plate"><span>' + t('accessories') + '</span></span><span class="knob long" aria-hidden="true"></span></button></div>';
  var door = function (side) {
    return '<div class="arm-door ' + side + '" aria-hidden="true"><div class="face out"><i></i><i></i><b></b></div><div class="face in">' + (side === 'l' ? '<div class="mirror"><span class="m1">' + t('armMirror1') + '<br>' + t('armMirror2') + '</span><span class="m2">Montréal</span></div>' : '<i></i><i></i>') + '</div></div>';
  };
  return '<section class="arm-sec sec' + (armSeen ? ' on' : '') + '"><div class="wrap arm-head"><p class="eyebrow">' + t('armEy') + '</p><h2 class="title">' + t('armT') + '</h2><p class="lead">' + t('armP') + '</p>' +
    '<ol class="arm-steps"><li><span>1</span>' + t('armS1') + '</li><li><span>2</span>' + t('armS2') + '</li><li><span>3</span>' + t('armS3') + '</li></ol></div>' +
    '<div class="arm-fit"><div class="arm-stage">' +
    '<div class="arm-tag" aria-hidden="true"><svg viewBox="0 0 120 230"><path d="M30 2 C20 40 70 50 58 96" stroke="#5A4636" stroke-width="1.5" fill="none"/><path d="M34 96 H82 L94 116 V214 H22 V116 Z" fill="#F7F2EA" stroke="#A3643A" stroke-width="2"/><circle cx="58" cy="114" r="5" stroke="#A3643A" stroke-width="2" fill="none"/></svg><span class="mono"><span>M</span><span>M</span></span></div>' +
    '<div class="arm-cornice" aria-hidden="true"></div><div class="arm-body"><div class="arm-in">' +
    '<div class="arm-shelf"><button type="button" class="arm-it it-shoes" data-arm="s" data-cat="shoes" aria-label="' + t('shoes') + '">' + ARM_SHOES + '<span class="arm-tip"><span class="pl" aria-hidden="true">+</span>' + t('armShoes') + '</span></button><span class="fold" aria-hidden="true"><i></i><i></i><i></i></span><button type="button" class="arm-it it-bag" data-arm="s" data-cat="purses" aria-label="' + t('purses') + '">' + ARM_BAG + '<span class="arm-tip"><span class="pl" aria-hidden="true">+</span>' + t('armBags') + '</span></button></div>' +
    '<div class="arm-rail" aria-hidden="true"></div><div class="arm-row">' + g + '</div><div class="arm-plank" aria-hidden="true"></div><div class="arm-carcass" aria-hidden="true"></div>' + acc +
    '<div class="arm-drawers">' + d + '</div><div class="arm-panel" role="region" aria-live="polite"></div></div></div>' +
    door('l') + door('r') + '<div class="arm-feet" aria-hidden="true"><i></i><i></i></div></div></div></section>';
}
function listFor(cat) { return ITEMS.filter(function (i) { return cat === 'new' ? i.isNew : cat === 'classics' ? i.classic : cat === 'sale' ? i.sale : i.cat === cat; }); }
function armPreview(cat, drawer) {
  var list = listFor(cat).slice(0, 4);
  var tiles = list.length ? '<div class="arm-mini">' + list.map(function (it) { return '<a href="#/p/' + encodeURIComponent(it.id) + '"><span class="ph">' + (it.photos && it.photos[0] ? photoOf(it) : riso(it.cat === 'accessories' ? it.sub : it.cat + (it.gender === 'men' ? '_m' : '_w'), 52)) + '</span><span class="nm">' + esc(it.name) + '</span></a>'; }).join('') + '</div>' : '<p class="lead">' + t('armNone') + '</p>';
  return tiles + '<div class="arm-acts"><a class="btn" href="#/c/' + cat + '">' + t('armOpen') + ' · ' + t(cat) + '</a><button type="button" class="btn-link" data-arm="close">' + t(drawer ? 'armClose' : 'armBack') + '</button></div>';
}
function armTagArt(word) {
  return '<svg viewBox="0 0 160 260" aria-hidden="true" shape-rendering="geometricPrecision"><path d="M80 0 C72 18 90 26 80 52" stroke="#5A4636" stroke-width="1.5" fill="none"/>' +
    '<path d="M50 70 L80 44 L110 70 C111 120 108 170 111 236 C90 239 70 237 49 238 C51 180 48 120 50 70 Z" fill="#F7F2EA" stroke="#A3643A" stroke-width="4" stroke-linejoin="round"/>' +
    '<circle cx="80" cy="64" r="6" fill="none" stroke="#A3643A" stroke-width="2.4"/><text x="80" y="150" text-anchor="middle" transform="rotate(90 80 150)" font-family="Italiana, serif" font-size="30" fill="#2A1E17" letter-spacing="2">' + esc(word) + '</text></svg>';
}
function armPanel(kind, cat) {
  var art, title, eyebrow, body;
  if (kind === 'g') { art = '<svg viewBox="0 0 160 260" aria-hidden="true">' + GARM[cat] + '</svg>'; title = t(cat + '_arm'); eyebrow = t('armFrom'); }
  else if (kind === 's') { art = cat === 'shoes' ? ARM_SHOES : ARM_BAG; title = t(cat); eyebrow = t('armFromShelf'); }
  else { art = cat === 'accessories' ? '<span class="arm-accart">' + ['watches', 'sunglasses', 'jewelry', 'belts'].map(function (k) { return riso(k, 74); }).join('') + '</span>' : armTagArt(t(cat)); title = t(cat); eyebrow = t('armFromD'); }
  if (GCATS.indexOf(cat) > -1) {
    body = '<p class="eyebrow" style="margin:4px 0 0">' + t('armShopFor') + '</p><div class="arm-gen">' + ['women', 'men'].map(function (g) {
      return '<a class="arm-gc" href="#/c/' + cat + '/' + g + '">' + riso(cat + (g === 'men' ? '_m' : '_w'), 92) + '<span>' + t(g) + '</span></a>';
    }).join('') + '</div><div class="arm-acts"><a class="btn-link" href="#/c/' + cat + '">' + t('armSeeAll') + ' · ' + t(cat) + '</a></div>';
  } else if (cat === 'accessories') {
    body = '<p class="eyebrow" style="margin:4px 0 0">' + t('armPick') + '</p><div class="arm-subs">' + SUBS.map(function (k) {
      return '<a class="arm-gc sm" href="#/c/accessories/' + k + '">' + riso(k, 58) + '<span>' + t(k) + '</span></a>';
    }).join('') + '</div><div class="arm-acts"><a class="btn" href="#/c/accessories">' + t('armSeeAll') + ' · ' + t('accessories') + '</a></div>';
  } else body = armPreview(cat, true);
  return '<button type="button" class="arm-x" data-arm="close" aria-label="' + t('armX') + '">' + ico('close', 20, 1.6) + '</button><div class="arm-big' + (kind === 's' ? ' shelf' : '') + '">' + art + '</div><div class="arm-info"><p class="eyebrow">' + eyebrow + '</p><h3>' + title + '</h3>' + body + '</div>';
}
function armClose(st) {
  st.classList.remove('pulled', 'drawer');
  var o = st.querySelectorAll('.is-out,.is-open,.is-lift'); for (var i = 0; i < o.length; i++) o[i].classList.remove('is-out', 'is-open', 'is-lift');
  var pn = st.querySelector('.arm-panel'); if (pn) pn.innerHTML = '';
  var tr = st.querySelectorAll('.arm-tray'); for (var j = 0; j < tr.length; j++) tr[j].innerHTML = '';
  st.removeAttribute('data-open');
}
function armFit() {
  var f = document.querySelector('.arm-fit'); if (!f) return;
  var k = Math.min(1, f.clientWidth / 1180);
  f.style.setProperty('--k', k); f.style.height = (900 * k) + 'px';
}
function armInit() {
  var sec = document.querySelector('.arm-sec'); if (!sec) return;
  armFit();
  if (armSeen) return;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) { sec.classList.add('on'); armSeen = true; return; }
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { sec.classList.add('on'); armSeen = true; io.disconnect(); } }); }, { threshold: 0.35 });
  io.observe(sec.querySelector('.arm-stage'));
}
window.addEventListener('resize', armFit);
document.addEventListener('pointerover', function (ev) {
  var g = ev.target.closest && ev.target.closest('.arm-g'); var row = ev.target.closest && ev.target.closest('.arm-row');
  if (!row) return;
  var h = g ? +g.getAttribute('data-i') : -1;
  var gs = row.querySelectorAll('.arm-g');
  for (var i = 0; i < gs.length; i++) gs[i].style.setProperty('--px', h < 0 || i === h ? '0px' : (i < h ? '-40px' : '40px'));
});
document.addEventListener('pointerout', function (ev) {
  var row = ev.target.closest && ev.target.closest('.arm-row'); if (!row || (ev.relatedTarget && row.contains(ev.relatedTarget))) return;
  var gs = row.querySelectorAll('.arm-g'); for (var i = 0; i < gs.length; i++) gs[i].style.setProperty('--px', '0px');
});
document.addEventListener('click', function (ev) {
  var el = ev.target.closest && ev.target.closest('[data-arm]');
  if (!el) { var op = document.querySelector('.arm-stage[data-open]'); if (op && !(ev.target.closest && ev.target.closest('.arm-panel'))) armClose(op); return; }
  var st = el.closest('.arm-stage'); if (!st) return;
  var kind = el.getAttribute('data-arm'), cat = el.getAttribute('data-cat');
  if (kind === 'close') { armClose(st); return; }
  if (st.getAttribute('data-open') === cat) { location.hash = '#/c/' + cat; return; }
  armClose(st);
  st.setAttribute('data-open', cat);
  if (kind === 'g') el.classList.add('is-out');
  else if (kind === 'd') el.closest('.arm-d').classList.add('is-open');
  else el.classList.add('is-lift');
  st.classList.add('pulled');
  st.querySelector('.arm-panel').innerHTML = armPanel(kind, cat);
});
document.addEventListener('keydown', function (ev) { if (ev.key !== 'Escape') return; var st = document.querySelector('.arm-stage[data-open]'); if (st) armClose(st); });

/* ---------- client portal + owner admin ---------- */
var PT = {
  en: { space: 'My space', spaceE: 'Your space', hello: 'Bonjour', signinT: 'Sign in to your space', suT: 'Create your account', suP: 'Save your favourites and sizes, follow your requests and talk with us in one place.', suBtn: 'Create my account', suHave: 'Already have an account? Sign in', newAcct: 'New to MtlMaison?', newAcctBtn: 'Create an account', phoneOpt: 'Phone (optional)', terms: 'By creating an account you accept our', privacy: 'privacy policy', errName: 'Please enter your name.', errEmail: 'Please enter a valid email.', errExistsSu: 'This email already has an account. Sign in, or choose a new password.', suWhy1: 'Follow every request and see your prices', suWhy2: 'Message us about a piece or a visit', suWhy3: 'Keep your sizes for faster requests', claimSignin: 'This email already has an account. Sign in and we’ll add this request to it.', signinAdd: 'Sign in', signinP: 'Follow your requests, see your prices and talk with us in one place.', email: 'Email', password: 'Password',
    remember: 'Remember me on this device', signin: 'Sign in', forgot: 'Forgot password?', newHere: 'New here? Your space is created with your first request.', haveRef: 'Already sent a request? Create your space',
    errWrong: 'That email and password don’t match.', errLocked: 'Too many tries. Wait 15 minutes, then try again.', errOffline: 'We could not reach the server. Check your connection and try again.', errGeneric: 'Something went wrong. Please try again.',
    forgotT: 'Choose a new password', forgotP: 'Enter the email of your space. We send you a link to choose a new password.', sendLink: 'Send me the link', forgotDone: 'If this email has a space, a link is on its way. It works for 2 hours. If nothing arrives, we send it to you ourselves within a day.',
    createT: 'Create your space', createP: 'Use the reference and email from your request. You’ll then follow it here.', ref: 'Request reference', pw2: 'Type the password again', pwRule: 'At least 8 characters. Longer is safer.',
    errMatch: 'The two passwords don’t match.', errPw: 'Your password needs at least 8 characters.', errNomatch: 'We can’t find a request with this reference and email.', errExists: 'This email already has a space. Sign in instead.', errExpired: 'This link has expired. Sign in, or ask us for a new one.',
    createBtn: 'Create my space', claimT: 'Follow this request in your space', claimP: 'Choose a password and you’ll see your price, messages and visits in one place.', inSpace: 'See it in your space',
    resetT: 'Choose a new password', resetBtn: 'Save my new password', resetNote: 'We sign you out everywhere else.',
    home: 'Home', requests: 'My requests', messages: 'Messages', visits: 'Visits', favs: 'Favourites', me: 'My info', signout: 'Sign out',
    priceReady: 'Your price is ready', seePrice: 'See my price', nextVisit: 'Next visit', seeAll: 'See all', browse: 'Browse the collection', newSize: 'New in at MtlMaison',
    noReq: 'No requests yet', noReqP: 'Add pieces to your cart and send a request. It will show up here.', noMsg: 'No messages yet', noMsgP: 'Write to us about a piece, a size or a visit.',
    noVisit: 'No visit booked', noVisitP: 'When we set a visit with you, it shows here.', bookVisit: 'Book a visit', reschedule: 'Ask to move it', cancelV: 'Cancel it',
    reqT: 'Request', pieces: 'pieces', piece: 'piece', total: 'Total', priceSoon: 'Price coming soon', whereAt: 'Where it’s at', imIn: 'I’m in', wantChanges: 'I want changes', msgUs: 'Message MtlMaison',
    changesPh: 'Tell us what you would like to change', sendChanges: 'Send my changes', cancel: 'Cancel', pickupNote: 'Pickup in Montréal · We share the address once you confirm.', deliveryNote: 'Delivery to',
    writeMsg: 'Write a message', send: 'Send', aboutReq: 'About request', you: 'You',
    meT: 'My info', name: 'Name', phone: 'Phone', language: 'Language', sizes: 'My sizes', sizesPh: 'e.g. Tops M · Pants 30 · Shoes 9', news: 'Email me when new pieces arrive', save: 'Save', saved: 'Saved',
    pwT: 'Change password', curPw: 'Current password', newPw: 'New password', delT: 'Delete my space', delP: 'This deletes your account and messages. Your past requests stay with us without your details.', delConfirm: 'I understand, delete my space', delBtn: 'Delete my space',
    loading: 'Loading…', st_new: 'Request sent', st_searching: 'We’re looking', st_price_sent: 'Price ready', st_changes: 'Changes asked', st_accepted: 'You’re in', st_preparing: 'Being prepared',
    st_ready_p: 'Ready for pickup', st_ready_d: 'On its way', st_done_p: 'Picked up', st_done_d: 'Delivered', st_closed: 'Closed', waiting: 'Waiting for you',
    admin: 'Admin', aRequests: 'Requests', aMessages: 'Messages', aClients: 'Clients', all: 'All', aSignT: 'Owner sign in', aSetupT: 'First time here?', aSetupP: 'We email a 6-digit code to the boutique inbox. Use it once to create your owner password.',
    aCode: 'Email me a code', aCodeSent: 'Code sent to the boutique inbox. It works for 15 minutes.', code: 'Code', aSetupBtn: 'Create owner access', errCode: 'That code is wrong or expired.',
    client: 'Client', how: 'How', status: 'Status', updated: 'Updated', pickup: 'Pickup', delivery: 'Delivery', sendPrice: 'Send the price', noteClient: 'Note to the client', changeStatus: 'Change status',
    setVisit: 'Set a visit', visitWhen: 'Date and time', clear: 'Clear', resetLink: 'Make a password link', resetLinkP: 'Send this link to the client. It works for 2 days.', joined: 'Joined', noClient: 'This request has no client space yet.',
    special: 'Special order', reqs: 'requests', note: 'Client note', unread: 'new', backList: 'Back to the list', pricesFor: 'Prices', notFound: 'Not found' },
  fr: { space: 'Mon espace', spaceE: 'Votre espace', hello: 'Bonjour', signinT: 'Connexion à votre espace', suT: 'Créer votre compte', suP: 'Gardez vos favoris et vos tailles, suivez vos demandes et écrivez-nous au même endroit.', suBtn: 'Créer mon compte', suHave: 'Déjà un compte? Se connecter', newAcct: 'Nouveau chez MtlMaison?', newAcctBtn: 'Créer un compte', phoneOpt: 'Téléphone (facultatif)', terms: 'En créant un compte, vous acceptez notre', privacy: 'politique de confidentialité', errName: 'Entrez votre nom.', errEmail: 'Entrez un courriel valide.', errExistsSu: 'Ce courriel a déjà un compte. Connectez-vous ou choisissez un nouveau mot de passe.', suWhy1: 'Suivez chaque demande et voyez vos prix', suWhy2: 'Écrivez-nous au sujet d’une pièce ou d’une visite', suWhy3: 'Gardez vos tailles pour des demandes plus rapides', claimSignin: 'Ce courriel a déjà un compte. Connectez-vous et nous y ajouterons cette demande.', signinAdd: 'Se connecter', signinP: 'Suivez vos demandes, voyez vos prix et écrivez-nous au même endroit.', email: 'Courriel', password: 'Mot de passe',
    remember: 'Rester connecté sur cet appareil', signin: 'Se connecter', forgot: 'Mot de passe oublié?', newHere: 'Nouveau? Votre espace est créé avec votre première demande.', haveRef: 'Déjà envoyé une demande? Créez votre espace',
    errWrong: 'Ce courriel et ce mot de passe ne correspondent pas.', errLocked: 'Trop d’essais. Attendez 15 minutes, puis réessayez.', errOffline: 'Impossible de joindre le serveur. Vérifiez votre connexion et réessayez.', errGeneric: 'Un problème est survenu. Réessayez.',
    forgotT: 'Choisir un nouveau mot de passe', forgotP: 'Entrez le courriel de votre espace. Nous vous envoyons un lien pour choisir un nouveau mot de passe.', sendLink: 'Envoyez-moi le lien', forgotDone: 'Si ce courriel a un espace, un lien est en route. Il fonctionne 2 heures. Si rien n’arrive, nous vous l’envoyons nous-mêmes d’ici un jour.',
    createT: 'Créer votre espace', createP: 'Utilisez la référence et le courriel de votre demande. Vous la suivrez ensuite ici.', ref: 'Référence de la demande', pw2: 'Retapez le mot de passe', pwRule: 'Au moins 8 caractères. Plus long, c’est plus sûr.',
    errMatch: 'Les deux mots de passe ne correspondent pas.', errPw: 'Votre mot de passe doit avoir au moins 8 caractères.', errNomatch: 'Aucune demande avec cette référence et ce courriel.', errExists: 'Ce courriel a déjà un espace. Connectez-vous.', errExpired: 'Ce lien a expiré. Connectez-vous ou demandez-nous un nouveau lien.',
    createBtn: 'Créer mon espace', claimT: 'Suivez cette demande dans votre espace', claimP: 'Choisissez un mot de passe : vous verrez votre prix, vos messages et vos visites au même endroit.', inSpace: 'La voir dans votre espace',
    resetT: 'Choisir un nouveau mot de passe', resetBtn: 'Enregistrer mon mot de passe', resetNote: 'Nous vous déconnectons partout ailleurs.',
    home: 'Accueil', requests: 'Mes demandes', messages: 'Messages', visits: 'Visites', favs: 'Favoris', me: 'Mes infos', signout: 'Se déconnecter',
    priceReady: 'Votre prix est prêt', seePrice: 'Voir mon prix', nextVisit: 'Prochaine visite', seeAll: 'Tout voir', browse: 'Voir la collection', newSize: 'Nouveautés chez MtlMaison',
    noReq: 'Aucune demande', noReqP: 'Ajoutez des pièces au panier et envoyez une demande. Elle apparaîtra ici.', noMsg: 'Aucun message', noMsgP: 'Écrivez-nous au sujet d’une pièce, d’une taille ou d’une visite.',
    noVisit: 'Aucune visite', noVisitP: 'Quand nous fixons une visite avec vous, elle apparaît ici.', bookVisit: 'Réserver une visite', reschedule: 'Demander à la déplacer', cancelV: 'L’annuler',
    reqT: 'Demande', pieces: 'pièces', piece: 'pièce', total: 'Total', priceSoon: 'Prix bientôt', whereAt: 'Où en est-elle', imIn: 'J’embarque', wantChanges: 'Je veux des changements', msgUs: 'Écrire à MtlMaison',
    changesPh: 'Dites-nous ce que vous aimeriez changer', sendChanges: 'Envoyer mes changements', cancel: 'Annuler', pickupNote: 'Ramassage à Montréal · Nous donnons l’adresse quand vous confirmez.', deliveryNote: 'Livraison à',
    writeMsg: 'Écrire un message', send: 'Envoyer', aboutReq: 'Au sujet de la demande', you: 'Vous',
    meT: 'Mes infos', name: 'Nom', phone: 'Téléphone', language: 'Langue', sizes: 'Mes tailles', sizesPh: 'ex. Hauts M · Pantalons 30 · Chaussures 9', news: 'M’écrire quand de nouvelles pièces arrivent', save: 'Enregistrer', saved: 'Enregistré',
    pwT: 'Changer le mot de passe', curPw: 'Mot de passe actuel', newPw: 'Nouveau mot de passe', delT: 'Supprimer mon espace', delP: 'Ceci supprime votre compte et vos messages. Vos anciennes demandes restent chez nous sans vos coordonnées.', delConfirm: 'Je comprends, supprimer mon espace', delBtn: 'Supprimer mon espace',
    loading: 'Chargement…', st_new: 'Demande envoyée', st_searching: 'On cherche', st_price_sent: 'Prix prêt', st_changes: 'Changements demandés', st_accepted: 'Vous embarquez', st_preparing: 'En préparation',
    st_ready_p: 'Prête à ramasser', st_ready_d: 'En route', st_done_p: 'Ramassée', st_done_d: 'Livrée', st_closed: 'Fermée', waiting: 'En attente de vous',
    admin: 'Admin', aRequests: 'Demandes', aMessages: 'Messages', aClients: 'Clients', all: 'Toutes', aSignT: 'Connexion propriétaire', aSetupT: 'Première fois?', aSetupP: 'Nous envoyons un code à 6 chiffres à la boîte courriel de la boutique. Utilisez-le une fois pour créer votre mot de passe.',
    aCode: 'M’envoyer un code', aCodeSent: 'Code envoyé à la boîte de la boutique. Il fonctionne 15 minutes.', code: 'Code', aSetupBtn: 'Créer l’accès propriétaire', errCode: 'Ce code est faux ou expiré.',
    client: 'Client', how: 'Mode', status: 'Statut', updated: 'Mis à jour', pickup: 'Ramassage', delivery: 'Livraison', sendPrice: 'Envoyer le prix', noteClient: 'Note au client', changeStatus: 'Changer le statut',
    setVisit: 'Fixer une visite', visitWhen: 'Date et heure', clear: 'Effacer', resetLink: 'Créer un lien de mot de passe', resetLinkP: 'Envoyez ce lien au client. Il fonctionne 2 jours.', joined: 'Inscrit', noClient: 'Cette demande n’a pas encore d’espace client.',
    special: 'Commande spéciale', reqs: 'demandes', note: 'Note du client', unread: 'nouveau', backList: 'Retour à la liste', pricesFor: 'Prix', notFound: 'Introuvable' }
};
function pt(k) { var d = PT[lang] || PT.en; return d[k] != null ? d[k] : (PT.en[k] != null ? PT.en[k] : k); }
var A = { me: null, loaded: false, loading: false, ad: null, adLoaded: false, adLoading: false, err: '', ok: '', busy: false, codeSent: false, link: '', change: '' };
function papi(path, body) {
  var o = { credentials: 'same-origin' };
  if (body) { o.method = 'POST'; o.headers = { 'Content-Type': 'application/json' }; o.body = JSON.stringify(body); }
  return fetch(path, o).then(function (r) { return r.json().then(function (j) { j.status = r.status; return j; }, function () { return { ok: false, error: 'http', status: r.status }; }); }, function () { return { ok: false, error: 'offline' }; });
}
function loadMe(force) { if (A.loading || (A.loaded && !force)) return; A.loading = true; papi('/api/me').then(function (j) { A.loading = false; A.loaded = true; A.me = j.ok ? j : null; render(true); }); }
function loadAdmin(force) { if (A.adLoading || (A.adLoaded && !force)) return; A.adLoading = true; papi('/api/admin/data').then(function (j) { A.adLoading = false; A.adLoaded = true; A.ad = j.ok ? j : null; render(true); }); }
function pErr(code) { return pt({ existsSu: 'errExistsSu', name: 'errName', email: 'errEmail', wrong: 'errWrong', locked: 'errLocked', offline: 'errOffline', nomatch: 'errNomatch', exists: 'errExists', expired: 'errExpired', password: 'errPw', code: 'errCode' }[code] || 'errGeneric'); }
function pDate(ts, withTime) { if (!ts) return ''; var d = new Date(ts), loc = lang === 'fr' ? 'fr-CA' : 'en-CA'; return d.toLocaleDateString(loc, { month: 'short', day: 'numeric' }) + (withTime ? ' · ' + d.toLocaleTimeString(loc, { hour: 'numeric', minute: '2-digit' }) : ''); }
function pVisit(v) { if (!v) return ''; var d = new Date(v); if (isNaN(d)) return esc(v); var loc = lang === 'fr' ? 'fr-CA' : 'en-CA'; return d.toLocaleDateString(loc, { weekday: 'short', month: 'short', day: 'numeric' }) + ' · ' + d.toLocaleTimeString(loc, { hour: 'numeric', minute: '2-digit' }); }
function stLabel(r, s) { s = s || r.status; if (s === 'ready' || s === 'done') return pt('st_' + s + (r.method === 'delivery' ? '_d' : '_p')); return pt('st_' + s); }
function stChip(r) { return '<span class="pchip st-' + r.status + '">' + stLabel(r) + '</span>'; }
function pieceArt(id, sz) { var it = byId(id); return riso(it ? (it.cat === 'accessories' ? it.sub : it.cat + (it.gender === 'men' ? '_m' : '_w')) : 'purses_w', sz || 44); }
function pMsgBox() { return (A.err ? '<p class="perr" role="alert">' + esc(A.err) + '</p>' : '') + (A.ok ? '<p class="pok" role="status">' + esc(A.ok) + '</p>' : ''); }
function pField(name, label, type, val, extra) { return '<label class="field">' + label + '<input name="' + name + '" type="' + (type || 'text') + '" value="' + esc(val || '') + '"' + (extra || '') + '></label>'; }
function pLoading() { return '<main id="main" tabindex="-1" class="wrap page portal"><p class="muted" style="padding:80px 0;text-align:center">' + pt('loading') + '</p></main>'; }
function pUnread(d) { return (d && d.messages || []).filter(function (m) { return m.sender === 'boutique' && !m.seen; }).length; }

/* ----- signed-out screens ----- */
function pAuthCard(title, sub, body) {
  return '<main id="main" tabindex="-1" class="wrap page portal"><div class="pauth"><span class="pauth-ico" aria-hidden="true">' + riso('purses_w', 64) + '</span><p class="eyebrow">' + t('armMirror1') + ' · Montréal</p><h1>' + title + '</h1>' + (sub ? '<p class="muted">' + sub + '</p>' : '') + pMsgBox() + body + '</div></main>';
}
function pSignIn(adminMode) {
  var form = '<form class="pform" data-pf="login" novalidate>' + pField('email', pt('email'), 'email', '', ' autocomplete="email" required') + pField('password', pt('password'), 'password', '', ' autocomplete="current-password" required') +
    '<a class="plink" href="#/account/forgot">' + pt('forgot') + '</a><label class="pcheck"><input type="checkbox" name="remember" checked> ' + pt('remember') + '</label>' +
    '<button class="btn" type="submit"' + (A.busy ? ' disabled' : '') + '>' + pt('signin') + '</button></form>';
  if (adminMode) {
    var setup = '<div class="psetup"><h2>' + pt('aSetupT') + '</h2><p class="muted">' + pt('aSetupP') + '</p>' + (A.codeSent ? '<p class="pok">' + pt('aCodeSent') + '</p><form class="pform" data-pf="admin-setup" novalidate>' + pField('code', pt('code'), 'text', '', ' inputmode="numeric" autocomplete="one-time-code"') + pField('email', pt('email'), 'email', 'mtlmaison1@gmail.com') + pField('password', pt('password'), 'password', '', ' autocomplete="new-password"') + '<p class="muted small">' + pt('pwRule') + '</p><button class="btn" type="submit">' + pt('aSetupBtn') + '</button></form>' : '<button type="button" class="btn-o" data-pa="admin-code">' + pt('aCode') + '</button>') + '</div>';
    return pAuthCard(pt('aSignT'), '', form + setup);
  }
  return pAuthCard(pt('signinT'), pt('signinP'), form + '<div class="psu-cta"><p>' + pt('newAcct') + '</p><a class="btn-o" href="#/account/signup">' + pt('newAcctBtn') + '</a></div><a class="btn-link" href="#/account/create">' + pt('haveRef') + '</a>');
}
function pSignUp() {
  var why = ['suWhy1', 'suWhy2', 'suWhy3'].map(function (k) { return '<li>' + ico('check', 16, 1.8) + pt(k) + '</li>'; }).join('');
  return pAuthCard(pt('suT'), pt('suP'), '<ul class="psu-why">' + why + '</ul><form class="pform" data-pf="signup" novalidate>' +
    pField('name', pt('name'), 'text', '', ' autocomplete="name" required') + pField('email', pt('email'), 'email', '', ' autocomplete="email" required') + pField('phone', pt('phoneOpt'), 'tel', '', ' autocomplete="tel"') + pPwFields() +
    '<label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>' +
    '<label class="pcheck"><input type="checkbox" name="news"> ' + pt('news') + '</label>' +
    '<p class="muted small">' + pt('terms') + ' <a href="#/privacy">' + pt('privacy') + '</a>.</p>' +
    '<button class="btn" type="submit"' + (A.busy ? ' disabled' : '') + '>' + pt('suBtn') + '</button></form><a class="btn-link" href="#/account">' + pt('suHave') + '</a>');
}
function pForgot() { return pAuthCard(pt('forgotT'), pt('forgotP'), A.ok ? '<a class="btn-o" href="#/account">' + pt('signin') + '</a>' : '<form class="pform" data-pf="forgot" novalidate>' + pField('email', pt('email'), 'email', '', ' autocomplete="email"') + '<button class="btn" type="submit">' + pt('sendLink') + '</button></form><a class="btn-link" href="#/account">' + pt('signin') + '</a>'); }
function pPwFields() { return pField('password', pt('password'), 'password', '', ' autocomplete="new-password"') + pField('password2', pt('pw2'), 'password', '', ' autocomplete="new-password"') + '<p class="muted small">' + pt('pwRule') + '</p>'; }
function pCreate(claim) {
  if (claim) return pAuthCard(pt('createT'), pt('claimP'), '<form class="pform" data-pf="create" novalidate><input type="hidden" name="claim" value="' + esc(claim) + '">' + pPwFields() + '<button class="btn" type="submit">' + pt('createBtn') + '</button></form>');
  return pAuthCard(pt('createT'), pt('createP'), '<form class="pform" data-pf="create" novalidate>' + pField('ref', pt('ref'), 'text', '', ' placeholder="MM-XXXXX" autocapitalize="characters"') + pField('email', pt('email'), 'email', '', ' autocomplete="email"') + pPwFields() + '<button class="btn" type="submit">' + pt('createBtn') + '</button></form><a class="btn-link" href="#/account">' + pt('signin') + '</a>');
}
function pReset(tok) { return pAuthCard(pt('resetT'), pt('resetNote'), '<form class="pform" data-pf="reset" novalidate><input type="hidden" name="token" value="' + esc(tok) + '">' + pPwFields() + '<button class="btn" type="submit">' + pt('resetBtn') + '</button></form>'); }
function pClaimCard(sent) {
  if (sent.hasAccount) return '<div class="pclaim"><span aria-hidden="true">' + riso('purses_w', 54) + '</span><div><h2>' + pt('claimT') + '</h2><a class="btn" href="#/account/r/' + esc(sent.ref) + '">' + pt('inSpace') + '</a></div></div>';
  if (!sent.claim) return '';
  if (A.claimSignin) return '<div class="pclaim"><span aria-hidden="true">' + riso('purses_w', 54) + '</span><div><h2>' + pt('claimT') + '</h2><p class="muted">' + pt('claimSignin') + '</p>' + pMsgBox() + '<form class="pform" data-pf="login" novalidate>' + pField('email', pt('email'), 'email', sent.email, ' autocomplete="email"') + pField('password', pt('password'), 'password', '', ' autocomplete="current-password"') + '<input type="hidden" name="remember" value="1"><a class="plink" href="#/account/forgot">' + pt('forgot') + '</a><button class="btn" type="submit">' + pt('signinAdd') + '</button></form></div></div>';
  return '<div class="pclaim"><span aria-hidden="true">' + riso('purses_w', 54) + '</span><div><h2>' + pt('claimT') + '</h2><p class="muted">' + pt('claimP') + '</p>' + pMsgBox() + '<form class="pform" data-pf="create" novalidate><input type="hidden" name="claim" value="' + esc(sent.claim) + '"><input type="hidden" name="goto" value="#/account/r/' + esc(sent.ref) + '">' + pPwFields() + '<button class="btn" type="submit">' + pt('createBtn') + '</button></form></div></div>';
}

/* ----- client space ----- */
function pShell(active, body) {
  var d = A.me, u = d.user, ready = d.requests.filter(function (r) { return r.status === 'price_sent'; }).length, unread = pUnread(d);
  var nav = [['', 'home', 'home'], ['requests', 'requests', 'bag'], ['messages', 'messages', 'message'], ['visits', 'visits', 'calendar'], ['favourites', 'favs', 'heart'], ['me', 'me', 'user']];
  var side = nav.map(function (n) { var b = n[0] === 'requests' ? ready : n[0] === 'messages' ? unread : 0; return '<a href="#/account' + (n[0] ? '/' + n[0] : '') + '"' + (active === n[0] ? ' aria-current="page"' : '') + '>' + ico(n[2], 20, 1.5) + '<span>' + pt(n[1]) + '</span>' + (b ? '<b>' + b + '</b>' : '') + '</a>'; }).join('');
  var tabs = nav.slice(1).map(function (n) { var b = n[0] === 'requests' ? ready : n[0] === 'messages' ? unread : 0; return '<a href="#/account/' + n[0] + '"' + (active === n[0] ? ' aria-current="page"' : '') + '>' + ico(n[2], 22, 1.5) + '<span>' + pt(n[1]) + '</span>' + (b ? '<b>' + b + '</b>' : '') + '</a>'; }).join('');
  return '<main id="main" tabindex="-1" class="wrap page portal"><div class="pgrid"><aside class="pside"><p class="eyebrow">' + pt('spaceE') + '</p><p class="pside-name serif">' + esc(u.name || u.email) + '</p><nav aria-label="' + pt('space') + '">' + side + '<button type="button" data-pa="logout">' + ico('back', 20, 1.5) + '<span>' + pt('signout') + '</span></button></nav></aside>' +
    '<section class="pmain">' + body + '</section></div><nav class="ptabs" aria-label="' + pt('space') + '">' + tabs + '</nav></main>';
}
function pReqCard(r) {
  var labels = r.items.map(function (i) { return esc(i.label || i.id); }).join(', ');
  return '<a class="preq" href="#/account/r/' + esc(r.ref) + '"><span class="preq-art" aria-hidden="true">' + pieceArt(r.items[0] && r.items[0].id, 40) + '</span><span class="preq-txt"><strong>' + labels + '</strong><small>' + pt('reqT') + ' ' + esc(r.ref) + ' · ' + pDate(r.created) + '</small></span>' + stChip(r) + '</a>';
}
function pHome() {
  var d = A.me, u = d.user, first = (u.name || '').split(' ')[0];
  var ready = d.requests.filter(function (r) { return r.status === 'price_sent'; })[0];
  var visit = d.requests.filter(function (r) { return r.visit && new Date(r.visit) > new Date(Date.now() - 3600000); }).sort(function (a, b) { return new Date(a.visit) - new Date(b.visit); })[0];
  var top = '';
  if (ready) top += '<a class="paction" href="#/account/r/' + esc(ready.ref) + '"><span class="eyebrow">' + pt('reqT') + ' ' + esc(ready.ref) + '</span><h2>' + pt('priceReady') + '</h2><p>' + ready.items.length + ' ' + pt(ready.items.length === 1 ? 'piece' : 'pieces') + ' · ' + ready.items.map(function (i) { return esc(i.label || i.id); }).join(', ') + '</p><span class="btn">' + pt('seePrice') + '</span></a>';
  if (visit) { var vd = new Date(visit.visit); top += '<div class="pvisit"><span class="pcal"><small>' + vd.toLocaleDateString(lang === 'fr' ? 'fr-CA' : 'en-CA', { month: 'short' }).toUpperCase() + '</small><strong>' + vd.getDate() + '</strong></span><div><span class="eyebrow">' + pt('nextVisit') + '</span><p class="serif">' + pVisit(visit.visit) + '</p><p class="muted small">Montréal</p></div><a class="btn-link" href="#/account/visits">' + pt('reschedule') + '</a></div>'; }
  var reqs = d.requests.slice(0, 3).map(pReqCard).join('');
  var msgs = d.messages.slice(-2).reverse().map(function (m) { return '<a class="pmsg-prev" href="#/account/messages"><strong>' + (m.sender === 'boutique' ? 'MtlMaison' : pt('you')) + '</strong><span>' + esc(m.body).slice(0, 120) + '</span><small>' + pDate(m.created, true) + '</small></a>'; }).join('');
  var news = ITEMS.filter(function (i) { return i.isNew; }).slice(0, 4);
  return pShell('', '<p class="eyebrow">' + pt('spaceE') + '</p><h1 class="phead">' + pt('hello') + (first ? ' ' + esc(first) : '') + '</h1>' + (top ? '<div class="ptop">' + top + '</div>' : '') +
    '<section class="psec"><div class="row-head"><h2 class="title">' + pt('requests') + '</h2>' + (d.requests.length ? '<a class="btn-link" href="#/account/requests">' + pt('seeAll') + '</a>' : '') + '</div>' + (reqs || pEmpty('purses_w', pt('noReq'), pt('noReqP'), '<a class="btn" href="#/c/all">' + pt('browse') + '</a>')) + '</section>' +
    (msgs ? '<section class="psec"><div class="row-head"><h2 class="title">' + pt('messages') + '</h2><a class="btn-link" href="#/account/messages">' + pt('seeAll') + '</a></div>' + msgs + '</section>' : '') +
    (news.length ? '<section class="psec"><div class="row-head"><h2 class="title">' + pt('newSize') + '</h2><a class="btn-link" href="#/c/new">' + pt('seeAll') + '</a></div>' + grid(news) + '</section>' : ''));
}
function pEmpty(art, title, body, act) { return '<div class="pempty"><span aria-hidden="true">' + riso(art, 72) + '</span><h3 class="serif">' + title + '</h3><p class="muted">' + body + '</p>' + (act || '') + '</div>'; }
function pRequests() { var d = A.me; return pShell('requests', '<h1 class="phead">' + pt('requests') + '</h1>' + (d.requests.length ? d.requests.map(pReqCard).join('') : pEmpty('purses_w', pt('noReq'), pt('noReqP'), '<a class="btn" href="#/c/all">' + pt('browse') + '</a>'))); }
function pTimeline(r) {
  var steps = ['new'].concat(r.history.some(function (h) { return h.s === 'searching'; }) || r.status === 'searching' ? ['searching'] : []).concat(['price_sent', 'accepted', 'preparing', 'ready', 'done']);
  var reached = {}; r.history.forEach(function (h) { reached[h.s] = h.t; });
  if (reached.changes && !reached.price_sent) reached.price_sent = reached.changes;
  var cur = r.status === 'changes' ? 'price_sent' : r.status, ci = steps.indexOf(cur);
  return '<ol class="ptime">' + steps.map(function (s, i) { var done = i <= ci; return '<li class="' + (done ? 'pt-done' : '') + (i === ci ? ' pt-cur' : '') + '"><span class="dot" aria-hidden="true"></span><span><strong>' + stLabel(r, s) + '</strong>' + (reached[s] ? '<small>' + pDate(reached[s], true) + '</small>' : '') + '</span></li>'; }).join('') + '</ol>';
}
function pReqDetail(ref) {
  var d = A.me, r = d.requests.filter(function (x) { return x.ref === ref; })[0];
  if (!r) return pShell('requests', pEmpty('purses_w', pt('notFound'), '', '<a class="btn" href="#/account/requests">' + pt('requests') + '</a>'));
  var priced = ['price_sent', 'changes', 'accepted', 'preparing', 'ready', 'done'].indexOf(r.status) > -1 && (r.total || r.prices.length);
  var rows = r.items.map(function (i, k) { var it = byId(i.id); return '<li><span class="pr-art" aria-hidden="true">' + pieceArt(i.id, 48) + '</span><span class="pr-txt"><strong>' + esc(i.label || i.id) + '</strong><small>' + esc(it ? [it.brand, it.size].filter(Boolean).join(' · ') : i.id) + (i.special ? ' · ' + pt('special') : '') + '</small></span><span class="pr-price serif">' + (priced && r.prices[k] ? esc(r.prices[k]) : '') + '</span></li>'; }).join('');
  var acts = '';
  if (r.status === 'price_sent') {
    acts = A.change === ref ? '<form class="pform" data-pf="respond" novalidate><input type="hidden" name="ref" value="' + esc(ref) + '"><input type="hidden" name="choice" value="change"><label class="field">' + pt('wantChanges') + '<textarea name="message" rows="4" placeholder="' + esc(pt('changesPh')) + '"></textarea></label><div class="pbtns"><button class="btn" type="submit">' + pt('sendChanges') + '</button><button type="button" class="btn-link" data-pa="change-off">' + pt('cancel') + '</button></div></form>'
      : '<div class="pbtns"><button type="button" class="btn" data-pa="im-in" data-ref="' + esc(ref) + '">' + ico('check', 18, 1.8) + pt('imIn') + '</button><button type="button" class="btn-o" data-pa="change-on" data-ref="' + esc(ref) + '">' + pt('wantChanges') + '</button></div>';
  }
  return pShell('requests', '<a class="btn-link pback" href="#/account/requests">' + ico('back', 16, 1.6) + pt('requests') + '</a><div class="pdet-head"><div><p class="eyebrow">' + pt('reqT') + ' ' + esc(ref) + ' · ' + pDate(r.created) + '</p><h1 class="phead">' + (r.status === 'price_sent' ? pt('priceReady') : stLabel(r)) + '</h1></div>' + stChip(r) + '</div>' +
    '<div class="pdet"><div class="pdet-main"><ul class="prows">' + rows + '</ul><div class="ptotal"><span>' + pt('total') + ' · ' + r.items.length + ' ' + pt(r.items.length === 1 ? 'piece' : 'pieces') + '</span><strong class="serif">' + (priced ? esc(r.total) : pt('priceSoon')) + '</strong></div>' +
    (r.pnote ? '<p class="pnote-box">' + esc(r.pnote) + '</p>' : '') + '<p class="muted small">' + (r.method === 'delivery' ? pt('deliveryNote') + ' ' + esc(r.place) : pt('pickupNote')) + '</p>' + pMsgBox() + acts +
    '<a class="btn-link" href="#/account/messages/' + esc(ref) + '">' + ico('message', 18, 1.5) + pt('msgUs') + '</a></div><aside class="pdet-side"><h2 class="title">' + pt('whereAt') + '</h2>' + pTimeline(r) + (r.visit ? '<p class="pvis-mini">' + ico('calendar', 18, 1.5) + pVisit(r.visit) + '</p>' : '') + '</aside></div>');
}
function pThread(msgs, me, refHint, formName, hidden) {
  var html = msgs.length ? msgs.map(function (m) { var mine = m.sender === me; return '<div class="pb ' + (mine ? 'mine' : 'theirs') + '">' + (m.ref ? '<a class="pb-ref" href="' + (me === 'client' ? '#/account/r/' : '#/admin/r/') + esc(m.ref) + '">' + esc(m.ref) + '</a>' : '') + '<p>' + esc(m.body).replace(/\n/g, '<br>') + '</p><small>' + (m.sender === 'boutique' ? 'MtlMaison' : (me === 'client' ? pt('you') : pt('client'))) + ' · ' + pDate(m.created, true) + '</small></div>'; }).join('') : '';
  setTimeout(function () { var th = document.getElementById('pthread'); if (th) th.scrollTop = th.scrollHeight; }, 0);
  return '<div class="pthread" id="pthread">' + (html || pEmpty('jewelry', pt('noMsg'), pt('noMsgP'))) + '</div><form class="pcompose" data-pf="' + formName + '" novalidate>' + (hidden || '') + '<input type="hidden" name="ref" value="' + esc(refHint || '') + '">' + (refHint ? '<span class="pc-ref">' + pt('aboutReq') + ' ' + esc(refHint) + '</span>' : '') + '<label class="sr-only" for="pc-body">' + pt('writeMsg') + '</label><textarea id="pc-body" name="body" rows="2" placeholder="' + esc(pt('writeMsg')) + '"></textarea><button class="btn" type="submit">' + pt('send') + '</button></form>';
}
function pMessages(ref) {
  var d = A.me; if (pUnread(d)) { d.messages.forEach(function (m) { if (m.sender === 'boutique') m.seen = 1; }); papi('/api/me/seen', {}); }
  return pShell('messages', '<h1 class="phead">' + pt('messages') + '</h1><p class="muted">MtlMaison · Montréal</p>' + pMsgBox() + pThread(d.messages, 'client', ref || '', 'msg'));
}
function pVisits() {
  var d = A.me, v = d.requests.filter(function (r) { return r.visit; }).sort(function (a, b) { return new Date(b.visit) - new Date(a.visit); });
  var list = v.map(function (r) { var vd = new Date(r.visit); return '<div class="pvisit"><span class="pcal"><small>' + (isNaN(vd) ? '' : vd.toLocaleDateString(lang === 'fr' ? 'fr-CA' : 'en-CA', { month: 'short' }).toUpperCase()) + '</small><strong>' + (isNaN(vd) ? '·' : vd.getDate()) + '</strong></span><div><span class="eyebrow">' + pt('reqT') + ' ' + esc(r.ref) + '</span><p class="serif">' + pVisit(r.visit) + '</p><p class="muted small">Montréal</p></div><div class="pbtns col"><a class="btn-link" href="#/account/messages/' + esc(r.ref) + '">' + pt('reschedule') + '</a><a class="btn-link" href="#/account/messages/' + esc(r.ref) + '">' + pt('cancelV') + '</a></div></div>'; }).join('');
  return pShell('visits', '<h1 class="phead">' + pt('visits') + '</h1>' + (list || pEmpty('watches', pt('noVisit'), pt('noVisitP'), '<a class="btn" href="#/book">' + pt('bookVisit') + '</a>')) + (list ? '<a class="btn-o" href="#/book">' + pt('bookVisit') + '</a>' : ''));
}
function pFavs() { var list = favs.map(byId).filter(Boolean); return pShell('favourites', '<h1 class="phead">' + pt('favs') + '</h1>' + (list.length ? grid(list) : pEmpty('purses_w', t('favEmpty'), t('favEmptyP'), '<a class="btn" href="#/c/all">' + pt('browse') + '</a>'))); }
function pMe() {
  var u = A.me.user;
  return pShell('me', '<h1 class="phead">' + pt('meT') + '</h1>' + pMsgBox() +
    '<form class="pform pcard" data-pf="me" novalidate>' + pField('name', pt('name'), 'text', u.name, ' autocomplete="name"') + '<label class="field">' + pt('email') + '<input type="email" value="' + esc(u.email) + '" disabled></label>' + pField('phone', pt('phone'), 'tel', u.phone, ' autocomplete="tel"') +
    '<label class="field">' + pt('language') + '<select name="lang"><option value="en"' + (u.lang !== 'fr' ? ' selected' : '') + '>English</option><option value="fr"' + (u.lang === 'fr' ? ' selected' : '') + '>Français</option></select></label>' + pField('sizes', pt('sizes'), 'text', u.sizes, ' placeholder="' + esc(pt('sizesPh')) + '"') +
    '<label class="pcheck"><input type="checkbox" name="news"' + (u.news ? ' checked' : '') + '> ' + pt('news') + '</label><button class="btn" type="submit">' + pt('save') + '</button></form>' +
    '<form class="pform pcard" data-pf="pw" novalidate><h2 class="title">' + pt('pwT') + '</h2>' + pField('current', pt('curPw'), 'password', '', ' autocomplete="current-password"') + pField('next', pt('newPw'), 'password', '', ' autocomplete="new-password"') + '<p class="muted small">' + pt('pwRule') + '</p><button class="btn-o" type="submit">' + pt('save') + '</button></form>' +
    '<form class="pform pcard danger" data-pf="delete" novalidate><h2 class="title">' + pt('delT') + '</h2><p class="muted">' + pt('delP') + '</p><label class="pcheck"><input type="checkbox" name="sure"> ' + pt('delConfirm') + '</label><button class="btn-o" type="submit">' + pt('delBtn') + '</button></form>' +
    '<button type="button" class="btn-link" data-pa="logout">' + pt('signout') + '</button>');
}
function pageAccount(r) {
  var sub = r.sub || '';
  if (sub === 'forgot') return pForgot();
  if (sub === 'signup') { if (A.loaded && A.me) { location.hash = '#/account'; return pLoading(); } return pSignUp(); }
  if (sub === 'create') return pCreate('');
  if (!A.loaded) { loadMe(); return pLoading(); }
  if (!A.me) return pSignIn(false);
  if (sub === 'requests') return pRequests();
  if (sub === 'r') return pReqDetail(r.ref || '');
  if (sub === 'messages') return pMessages(r.ref || '');
  if (sub === 'visits') return pVisits();
  if (sub === 'favourites') return pFavs();
  if (sub === 'me') return pMe();
  return pHome();
}

/* ----- owner admin ----- */
var ASTAT = ['new', 'searching', 'price_sent', 'changes', 'accepted', 'preparing', 'ready', 'done', 'closed'];
function aShell(tab, body) {
  var d = A.ad, unread = d.messages.filter(function (m) { return m.sender === 'client' && !m.seen; }).length, fresh = d.requests.filter(function (r) { return r.status === 'new' || r.status === 'changes'; }).length;
  return '<main id="main" tabindex="-1" class="wrap page portal admin"><div class="ahead"><p class="eyebrow">MtlMaison · ' + pt('admin') + '</p><nav class="atabs">' +
    [['', 'aRequests', fresh], ['messages', 'aMessages', unread], ['clients', 'aClients', 0]].map(function (n) { return '<a href="#/admin' + (n[0] ? '/' + n[0] : '') + '"' + (tab === n[0] ? ' aria-current="page"' : '') + '>' + pt(n[1]) + (n[2] ? '<b>' + n[2] + '</b>' : '') + '</a>'; }).join('') +
    '</nav><button type="button" class="btn-link" data-pa="logout">' + pt('signout') + '</button></div>' + pMsgBox() + body + '</main>';
}
function aUser(uid) { return (A.ad.users || []).filter(function (u) { return u.id === uid; })[0]; }
function aRequests() {
  var d = A.ad, f = S.aStat || '', list = d.requests.filter(function (r) { return !f || r.status === f; });
  var chips = '<div class="chips scroll">' + [''].concat(ASTAT).map(function (s) { var n = s ? d.requests.filter(function (r) { return r.status === s; }).length : d.requests.length; return '<button type="button" class="chip' + (f === s ? ' on' : '') + '" data-pa="astat" data-s="' + s + '">' + (s ? stLabel({ method: 'pickup' }, s) : pt('all')) + ' <em>' + n + '</em></button>'; }).join('') + '</div>';
  var rows = list.map(function (r) { return '<tr><td><a href="#/admin/r/' + esc(r.ref) + '">' + esc(r.ref) + '</a></td><td>' + esc(r.name || r.email || '—') + '</td><td>' + r.items.length + ' ' + pt(r.items.length === 1 ? 'piece' : 'pieces') + (r.items.some(function (i) { return i.special; }) ? ' · ' + pt('special') : '') + '</td><td>' + pt(r.method === 'delivery' ? 'delivery' : 'pickup') + '</td><td>' + stChip(r) + '</td><td>' + pDate(r.updated, true) + '</td></tr>'; }).join('');
  return aShell('', '<h1 class="phead">' + pt('aRequests') + '</h1>' + chips + (rows ? '<div class="atable-wrap"><table class="atable"><thead><tr><th>Ref</th><th>' + pt('client') + '</th><th>' + pt('pieces') + '</th><th>' + pt('how') + '</th><th>' + pt('status') + '</th><th>' + pt('updated') + '</th></tr></thead><tbody>' + rows + '</tbody></table></div>' : pEmpty('purses_w', pt('noReq'), '')));
}
function aReq(ref) {
  var d = A.ad, r = d.requests.filter(function (x) { return x.ref === ref; })[0];
  if (!r) return aShell('', pEmpty('purses_w', pt('notFound'), '', '<a class="btn" href="#/admin">' + pt('backList') + '</a>'));
  var u = r.uid ? aUser(r.uid) : null;
  var priceRows = r.items.map(function (i, k) { var it = byId(i.id); return '<li><span class="pr-art" aria-hidden="true">' + pieceArt(i.id, 44) + '</span><span class="pr-txt"><strong>' + esc(i.label || i.id) + '</strong><small>' + esc(i.id) + (it ? ' · ' + t('lvlLbl') + ' ' + (lvlOf(it) ? new Array(lvlOf(it) + 1).join('$') : '—') : '') + (i.special ? ' · ' + pt('special') : '') + '</small></span><input name="p' + k + '" value="' + esc(r.prices[k] || '') + '" aria-label="' + pt('pricesFor') + ' ' + esc(i.label || i.id) + '" placeholder="0 $"></li>'; }).join('');
  var thread = u ? pThread(d.messages.filter(function (m) { return m.uid === u.id; }), 'boutique', ref, 'amsg', '<input type="hidden" name="uid" value="' + u.id + '">') : '<p class="muted">' + pt('noClient') + '</p>';
  return aShell('', '<a class="btn-link pback" href="#/admin">' + ico('back', 16, 1.6) + pt('backList') + '</a><div class="pdet-head"><div><p class="eyebrow">' + esc(ref) + ' · ' + pDate(r.created, true) + '</p><h1 class="phead">' + esc(r.name || '—') + '</h1><p class="muted">' + esc(r.email) + (r.phone ? ' · ' + esc(r.phone) : '') + ' · ' + (r.lang === 'fr' ? 'Français' : 'English') + ' · ' + (r.method === 'delivery' ? pt('delivery') + ' · ' + esc(r.place) : pt('pickup')) + (u && u.sizes ? ' · ' + esc(u.sizes) : '') + '</p></div>' + stChip(r) + '</div>' +
    (r.note ? '<p class="pnote-box"><strong>' + pt('note') + ':</strong> ' + esc(r.note) + '</p>' : '') +
    '<div class="pdet"><div class="pdet-main"><form class="pform pcard" data-pf="price" novalidate><input type="hidden" name="ref" value="' + esc(ref) + '"><input type="hidden" name="n" value="' + r.items.length + '"><h2 class="title">' + pt('pricesFor') + '</h2><ul class="prows edit">' + priceRows + '</ul>' + pField('total', pt('total'), 'text', r.total, ' placeholder="0 $"') +
    '<label class="field">' + pt('noteClient') + '<textarea name="note" rows="3" placeholder="' + esc((r.lang === 'fr' ? 'Bonjour ' : 'Hi ') + ((r.name || '').split(' ')[0]) + ', …') + '">' + esc(r.pnote || '') + '</textarea></label><button class="btn" type="submit">' + pt('sendPrice') + '</button></form>' +
    '<div class="pcard"><h2 class="title">' + pt('aMessages') + '</h2>' + thread + '</div></div>' +
    '<aside class="pdet-side"><form class="pform pcard" data-pf="status" novalidate><input type="hidden" name="ref" value="' + esc(ref) + '"><label class="field">' + pt('changeStatus') + '<select name="status">' + ASTAT.map(function (s) { return '<option value="' + s + '"' + (r.status === s ? ' selected' : '') + '>' + stLabel(r, s) + '</option>'; }).join('') + '</select></label><button class="btn-o" type="submit">' + pt('save') + '</button></form>' +
    '<form class="pform pcard" data-pf="visit" novalidate><input type="hidden" name="ref" value="' + esc(ref) + '">' + pField('visit', pt('setVisit'), 'datetime-local', r.visit) + '<button class="btn-o" type="submit">' + pt('save') + '</button></form>' +
    '<div class="pcard"><h2 class="title">' + pt('whereAt') + '</h2>' + pTimeline(r) + '</div>' +
    (u ? '<div class="pcard"><button type="button" class="btn-link" data-pa="reset-link" data-uid="' + u.id + '">' + pt('resetLink') + '</button>' + (A.link ? '<p class="muted small">' + pt('resetLinkP') + '</p><input class="plinkbox" readonly value="' + esc(A.link) + '" onclick="this.select()">' : '') + '</div>' : '') + '</aside></div>');
}
function aMessages(uid) {
  var d = A.ad, byU = {};
  d.messages.forEach(function (m) { (byU[m.uid] = byU[m.uid] || []).push(m); });
  var ids = Object.keys(byU).map(Number).sort(function (a, b) { var x = byU[a][byU[a].length - 1].created, y = byU[b][byU[b].length - 1].created; return y - x; });
  var list = ids.map(function (id) { var u = aUser(id) || { email: '#' + id }, last = byU[id][byU[id].length - 1], un = byU[id].filter(function (m) { return m.sender === 'client' && !m.seen; }).length; return '<a class="pmsg-prev' + (id === uid ? ' on' : '') + '" href="#/admin/m/' + id + '"><strong>' + esc(u.name || u.email) + (un ? ' <b class="pbadge">' + un + ' ' + pt('unread') + '</b>' : '') + '</strong><span>' + esc(last.body).slice(0, 90) + '</span><small>' + pDate(last.created, true) + '</small></a>'; }).join('');
  var u = uid ? aUser(uid) : null;
  var right = u ? '<div class="pcard"><h2 class="title">' + esc(u.name || u.email) + '</h2><p class="muted small">' + esc(u.email) + (u.phone ? ' · ' + esc(u.phone) : '') + '</p>' + pThread(byU[uid] || [], 'boutique', '', 'amsg', '<input type="hidden" name="uid" value="' + uid + '">') + '</div>' : '';
  return aShell('messages', '<h1 class="phead">' + pt('aMessages') + '</h1><div class="amsgs"><div>' + (list || pEmpty('jewelry', pt('noMsg'), '')) + '</div><div>' + right + '</div></div>');
}
function aClients() {
  var d = A.ad, rows = d.users.map(function (u) { var n = d.requests.filter(function (r) { return r.uid === u.id; }).length; return '<tr><td>' + esc(u.name || '—') + '</td><td>' + esc(u.email) + '</td><td>' + esc(u.phone || '') + '</td><td>' + esc(u.sizes || '') + '</td><td>' + n + '</td><td>' + pDate(u.created) + '</td><td><a class="btn-link" href="#/admin/m/' + u.id + '">' + pt('aMessages') + '</a></td></tr>'; }).join('');
  return aShell('clients', '<h1 class="phead">' + pt('aClients') + '</h1>' + (rows ? '<div class="atable-wrap"><table class="atable"><thead><tr><th>' + pt('name') + '</th><th>' + pt('email') + '</th><th>' + pt('phone') + '</th><th>' + pt('sizes') + '</th><th>' + pt('reqs') + '</th><th>' + pt('joined') + '</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></div>' : pEmpty('tops_w', pt('aClients'), '')));
}
function pageAdmin(r) {
  if (!A.loaded) { loadMe(); return pLoading(); }
  if (!A.me || A.me.user.role !== 'admin') return pSignIn(true);
  if (!A.adLoaded) { loadAdmin(); return pLoading(); }
  if (!A.ad) return pSignIn(true);
  if (r.sub === 'r') return aReq(r.ref || '');
  if (r.sub === 'messages') return aMessages(0);
  if (r.sub === 'm') return aMessages(+r.ref || 0);
  if (r.sub === 'clients') return aClients();
  return aRequests();
}

/* ----- portal events ----- */
function pDone(j, okMsg, then) {
  A.busy = false;
  if (!j.ok) { A.err = pErr(j.error); A.ok = ''; render(true); return false; }
  A.err = ''; A.ok = okMsg || ''; if (then) then(); else render(true);
  return true;
}
function pAfterAuth() {
  var c = S.sent && !S.sent.hasAccount && S.sent.claim, back = S.sent && S.sent.ref;
  function done() { pRefresh(true); }
  if (c) papi('/api/me/claim', { claim: c }).then(function (j) { if (j.ok) { S.sent = null; location.hash = '#/account/r/' + back; } done(); });
  else done();
}
function pRefresh(admin) { A.loaded = false; if (admin) A.adLoaded = false; render(true); }
document.addEventListener('submit', function (ev) {
  var f = ev.target, kind = f.getAttribute && f.getAttribute('data-pf'); if (!kind) return;
  ev.preventDefault();
  var v = {}; Array.prototype.forEach.call(f.elements, function (el) { if (el.name) v[el.name] = el.type === 'checkbox' ? el.checked : el.value; });
  A.err = ''; A.ok = '';
  function pwCheck() { if ((v.password || '').length < 8) { A.err = pt('errPw'); render(true); return false; } if (v.password !== v.password2) { A.err = pt('errMatch'); render(true); return false; } return true; }
  if (kind === 'login') { A.busy = true; papi('/api/auth/login', { email: v.email, password: v.password, remember: v.remember }).then(function (j) { pDone(j, '', function () { pAfterAuth(); }); }); }
  else if (kind === 'signup') {
    if (!(v.name || '').trim()) { A.err = pt('errName'); render(true); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((v.email || '').trim())) { A.err = pt('errEmail'); render(true); return; }
    if (!pwCheck()) return;
    A.busy = true; papi('/api/auth/signup', { name: v.name, email: v.email, phone: v.phone, password: v.password, news: v.news, website: v.website, lang: lang }).then(function (j) { if (!j.ok && j.error === 'exists') j.error = 'existsSu'; pDone(j, '', function () { location.hash = '#/account'; pAfterAuth(); }); });
  }
  else if (kind === 'forgot') papi('/api/auth/forgot', { email: v.email }).then(function (j) { pDone(j, pt('forgotDone')); });
  else if (kind === 'create') { if (!pwCheck()) return; papi('/api/auth/create', { claim: v.claim, ref: v.ref, email: v.email, password: v.password, lang: lang }).then(function (j) { if (!j.ok && j.error === 'exists' && v.claim) { A.claimSignin = true; A.err = ''; render(true); return; } pDone(j, '', function () { A.loaded = false; if (S.sent) S.sent = null; location.hash = v.goto || '#/account'; render(true); }); }); }
  else if (kind === 'reset') { if (!pwCheck()) return; papi('/api/auth/reset', { token: v.token, password: v.password }).then(function (j) { pDone(j, '', function () { A.loaded = false; location.hash = '#/account'; }); }); }
  else if (kind === 'admin-setup') { if ((v.password || '').length < 8) { A.err = pt('errPw'); render(true); return; } papi('/api/auth/admin-setup', { code: v.code, email: v.email, password: v.password }).then(function (j) { pDone(j, '', function () { A.codeSent = false; pRefresh(true); }); }); }
  else if (kind === 'respond') { if (!(v.message || '').trim()) return; papi('/api/me/respond', { ref: v.ref, choice: 'change', message: v.message }).then(function (j) { A.change = ''; pDone(j, '', function () { pRefresh(); }); }); }
  else if (kind === 'msg') { if (!(v.body || '').trim()) return; papi('/api/me/message', { ref: v.ref, body: v.body }).then(function (j) { pDone(j, '', function () { pRefresh(); }); }); }
  else if (kind === 'me') papi('/api/me/update', { name: v.name, phone: v.phone, lang: v.lang, sizes: v.sizes, news: v.news }).then(function (j) { pDone(j, pt('saved'), function () { A.loaded = false; render(true); }); });
  else if (kind === 'pw') { if ((v.next || '').length < 8) { A.err = pt('errPw'); render(true); return; } papi('/api/me/password', { current: v.current, next: v.next }).then(function (j) { pDone(j, pt('saved')); }); }
  else if (kind === 'delete') { if (!v.sure) return; papi('/api/me/delete', {}).then(function (j) { pDone(j, '', function () { A.me = null; location.hash = '#/'; }); }); }
  else if (kind === 'price') { var p = []; for (var i = 0; i < +v.n; i++) p.push(v['p' + i] || ''); papi('/api/admin/price', { ref: v.ref, prices: p, total: v.total, note: v.note }).then(function (j) { pDone(j, pt('saved'), function () { pRefresh(true); }); }); }
  else if (kind === 'status') papi('/api/admin/status', { ref: v.ref, status: v.status }).then(function (j) { pDone(j, pt('saved'), function () { pRefresh(true); }); });
  else if (kind === 'visit') papi('/api/admin/visit', { ref: v.ref, visit: v.visit }).then(function (j) { pDone(j, pt('saved'), function () { pRefresh(true); }); });
  else if (kind === 'amsg') { if (!(v.body || '').trim()) return; papi('/api/admin/message', { uid: v.uid, ref: v.ref, body: v.body }).then(function (j) { pDone(j, '', function () { pRefresh(true); }); }); }
});
document.addEventListener('click', function (ev) {
  var el = ev.target.closest && ev.target.closest('[data-pa]'); if (!el) return;
  var a = el.getAttribute('data-pa'); A.err = ''; A.ok = '';
  if (a === 'logout') papi('/api/auth/logout', {}).then(function () { A.me = null; A.ad = null; A.loaded = true; A.adLoaded = false; location.hash = '#/account'; render(false); });
  else if (a === 'admin-code') papi('/api/auth/admin-code', {}).then(function (j) { if (j.ok) A.codeSent = true; else A.err = pErr(j.error); render(true); });
  else if (a === 'im-in') papi('/api/me/respond', { ref: el.getAttribute('data-ref'), choice: 'in' }).then(function (j) { pDone(j, '', function () { pRefresh(); }); });
  else if (a === 'change-on') { A.change = el.getAttribute('data-ref'); render(true); }
  else if (a === 'change-off') { A.change = ''; render(true); }
  else if (a === 'astat') { S.aStat = el.getAttribute('data-s'); render(true); }
  else if (a === 'reset-link') papi('/api/admin/reset-link', { uid: +el.getAttribute('data-uid') }).then(function (j) { A.link = j.ok ? j.link : ''; if (!j.ok) A.err = pErr(j.error); render(true); });
});
window.addEventListener('hashchange', function () { A.err = ''; A.ok = ''; A.link = ''; A.change = ''; var th = document.getElementById('pthread'); if (th) th.scrollTop = th.scrollHeight; });

/* ---------- pages ---------- */
function pageHome() {
  var news = ITEMS.filter(function (i) { return i.isNew; }).slice(0, 8);
  if (!news.length) news = ITEMS.slice(0, 8);
  var tiles = CATS.map(function (c) { return '<a class="tile fx" href="#/c/' + c + '"><span class="sq" style="color:var(--caramel)">' + ico(c, 72, 1) + '</span><span class="nm">' + t(c) + '</span><span class="ds">' + t(c + '_d') + '</span></a>'; }).join('');
  var tag = '<span class="tagmark"><span class="tagsway"><svg viewBox="0 0 300 300" overflow="visible" aria-hidden="true" shape-rendering="geometricPrecision">' +
    '<g class="tg-body" fill="none" stroke-linecap="round" stroke-linejoin="round"><path pathLength="1" d="M 112 34 L 188 34 L 234 80 L 234 284 L 66 284 L 66 80 Z" stroke="#A3643A" stroke-width="6"/><circle pathLength="1" cx="150" cy="66" r="7" stroke="#A3643A" stroke-width="3"/></g>' +
    '<g class="tg-thread"><path class="th" pathLength="1" d="M 150 59 C 138 40, 152 24, 162 32 C 170 38, 160 46, 168 42 C 178 36, 176 22, 190 22 C 200 22, 198 30, 207 27 C 212 25, 214 22, 218 21" fill="none" stroke="#A3643A" stroke-width="2" stroke-linecap="round"/>' +
    '<g class="tg-needle"><g transform="translate(214 22) rotate(-15)"><path d="M0 -2.3 L30 -0.9 L41 0 L30 0.9 L0 2.3 Q-3.5 0 0 -2.3 Z" fill="#2A1E17"/><ellipse cx="4.6" cy="0" rx="2.5" ry="0.85" style="fill:var(--sand)"/></g><path class="tg-tail" d="M 219 21 C 223 23, 223 27, 220 30" fill="none" stroke="#A3643A" stroke-width="2" stroke-linecap="round"/></g></g></svg>' +
    '<span class="mono" role="img" aria-label="MM"><span>M</span><span>M</span></span></span></span><img class="hero-name" src="assets/mtlmaison-name.png" alt="MtlMaison">';
  var sIc = ['bag', 'mail', 'new', 'check'];
  var steps = [0, 1, 2, 3].map(function (i) { return '<a class="step fx" href="#/how" style="text-decoration:none;color:inherit"><span style="color:var(--caramel)">' + ico(sIc[i], 34, 1.2) + '</span><p class="eyebrow">0' + (i + 1) + '</p><h3>' + t('sTitle')[i] + '</h3><p>' + t('sShort')[i] + '</p></a>'; }).join('');
  var why = [['w1t', 'w1p'], ['w2t', 'w2p'], ['w3t', 'w3p']].map(function (s) { return '<div class="why"><h3>' + t(s[0]) + '</h3><p>' + t(s[1]) + '</p></div>'; }).join('');
  return '<main id="main" tabindex="-1">' +
    '<section class="wrap hero"><div class="hero-text"><p class="eyebrow">Montréal</p><h1>' + t('heroT') + '</h1><p class="lead">' + t('heroP') + '</p><div class="hero-btns"><a class="btn" href="#/c/all">' + t('browse') + '</a><a class="btn-o" href="#/how">' + t('howNav') + '</a></div></div><div class="hero-art">' + tag + '</div></section>' +
    armoire() + '<section class="alt sec tiles-sec"><div class="wrap"><div class="row-head" style="margin-bottom:28px"><h2 class="title">' + t('shopBy') + '</h2></div><div class="tiles">' + tiles + '</div></div></section>' +
    '<section class="sec"><div class="wrap"><div class="row-head" style="margin-bottom:28px"><h2 class="title">' + t('newIn') + '</h2><a class="btn-link" href="#/c/all">' + t('seeAll') + '</a></div>' + (news.length ? grid(news) : empty(t('noPieces'), t('noPiecesP'))) + '</div></section>' +
    '<section class="alt sec"><div class="wrap"><h2 class="title" style="margin-bottom:28px">' + t('howT') + '</h2><div class="steps">' + steps + '</div><p style="margin:28px 0 0"><a class="btn-link" href="#/how">' + t('fullDetails') + '</a></p></div></section>' +
    '<section class="sec"><div class="wrap why-grid"><h2 class="title">' + t('whyT') + '</h2><div class="why-items">' + why + '</div></div></section>' +
    '<section class="visit sec"><div class="wrap visit-in"><div style="display:flex;flex-direction:column;gap:16px"><h2>' + t('visitT') + '</h2><p style="margin:0;font-size:16px">' + t('visitP') + '</p></div><div class="btns"><a class="btn-l" href="#/book">' + t('bookVisit') + '</a>' + (CONFIG.instagram ? '<a class="btn-ol" href="' + igUrl() + '" target="_blank" rel="noopener">' + t('msgUs') + '</a>' : '') + '</div></div></section></main>';
}

Object.assign(T.en, {"filters": "Filters", "f_who": "Who it’s for", "f_type": "Type", "f_q": "Quality", "f_lvl": "Price", "f_size": "Size", "f_brand": "Brand", "f_avail": "Availability", "inStock": "In stock", "canOrder": "We can order it", "clearAll": "Clear all", "fShow": "Show", "remove": "Remove", "sortLo": "Price: low to high", "sortHi": "Price: high to low", "q_prestige": "Prestige", "q_signature": "Signature", "q_essential": "Essential", "q_prestige_d": "Our finest pieces, top quality", "q_signature_d": "Very high quality", "q_essential_d": "Good quality, everyday luxury", "ty_sweaters": "Sweaters", "ty_cardigans": "Cardigans", "ty_shirts": "Shirts", "ty_tshirts": "T-shirts", "ty_hoodies": "Hoodies", "ty_trousers": "Trousers", "ty_jeans": "Jeans", "ty_skirts": "Skirts", "ty_shorts": "Shorts", "ty_coats": "Coats", "ty_puffers": "Puffers", "ty_blazers": "Blazers", "ty_leather": "Leather jackets", "ty_heels": "Heels", "ty_boots": "Boots", "ty_sneakers": "Sneakers", "ty_dress": "Dress shoes", "ty_loafers": "Loafers", "ty_sandals": "Sandals", "ty_handbags": "Handbags", "ty_crossbody": "Crossbody", "ty_totes": "Totes", "ty_clutches": "Clutches", "ty_briefcases": "Briefcases", "qualityLbl": "Quality"});
Object.assign(T.fr, {"filters": "Filtres", "f_who": "Pour qui", "f_type": "Type", "f_q": "Qualité", "f_lvl": "Prix", "f_size": "Taille", "f_brand": "Marque", "f_avail": "Disponibilité", "inStock": "En stock", "canOrder": "On peut la commander", "clearAll": "Tout effacer", "fShow": "Voir", "remove": "Retirer", "sortLo": "Prix : du plus bas au plus élevé", "sortHi": "Prix : du plus élevé au plus bas", "q_prestige": "Prestige", "q_signature": "Signature", "q_essential": "Essentiel", "q_prestige_d": "Nos plus belles pièces, qualité supérieure", "q_signature_d": "Très haute qualité", "q_essential_d": "Belle qualité, luxe au quotidien", "ty_sweaters": "Chandails", "ty_cardigans": "Cardigans", "ty_shirts": "Chemises", "ty_tshirts": "T-shirts", "ty_hoodies": "Kangourous", "ty_trousers": "Pantalons", "ty_jeans": "Jeans", "ty_skirts": "Jupes", "ty_shorts": "Shorts", "ty_coats": "Manteaux", "ty_puffers": "Doudounes", "ty_blazers": "Blazers", "ty_leather": "Vestes en cuir", "ty_heels": "Talons", "ty_boots": "Bottes", "ty_sneakers": "Espadrilles", "ty_dress": "Chaussures habillées", "ty_loafers": "Mocassins", "ty_sandals": "Sandales", "ty_handbags": "Sacs à main", "ty_crossbody": "Bandoulière", "ty_totes": "Fourre-tout", "ty_clutches": "Pochettes", "ty_briefcases": "Porte-documents", "qualityLbl": "Qualité"});
Object.assign(T.en, {"f_color": "Colour", "f_cond": "Condition", "fMore": "Show more brands", "fLess": "Show fewer", "av_in": "In stock", "av_order": "We can order it", "av_sale": "On sale", "av_newin": "New arrivals", "sg_letter": "Letter sizes (US / Canada)", "sg_womenNum": "Women’s numbers (US / Canada)", "sg_menWaist": "Men’s waist (inches)", "sg_menChest": "Men’s jacket (chest)", "sg_womenShoe": "Women’s shoes (US / Canada)", "sg_menShoe": "Men’s shoes (US / Canada)", "sg_one": "One size", "sg_all": "Sizes", "sg_other": "Other sizes", "c_nwt": "New with tags", "c_nwot": "New without tags", "c_excellent": "Excellent", "c_verygood": "Very good", "c_good": "Good", "co_black": "Black", "co_white": "White", "co_cream": "Cream", "co_beige": "Beige", "co_camel": "Camel", "co_brown": "Brown", "co_grey": "Grey", "co_navy": "Navy", "co_blue": "Blue", "co_green": "Green", "co_red": "Red", "co_burgundy": "Burgundy", "co_pink": "Pink", "co_purple": "Purple", "co_yellow": "Yellow", "co_orange": "Orange", "co_gold": "Gold", "co_silver": "Silver", "co_multi": "Multicolour", "ty_polos": "Polos", "ty_tanks": "Tank tops", "ty_crop": "Crop tops", "ty_leggings": "Leggings", "ty_joggers": "Sweatpants & joggers", "ty_parkas": "Parkas", "ty_trench": "Trench coats", "ty_denim": "Denim jackets", "ty_bombers": "Bombers", "ty_vests": "Vests", "ty_flats": "Flats", "ty_mules": "Mules", "ty_shoulder": "Shoulder bags", "ty_mini": "Mini bags", "ty_backpacks": "Backpacks", "ty_beltbags": "Belt bags", "ty_travel": "Travel & weekender", "ty_hoodies": "Sweatshirts & hoodies", "ty_shirts": "Shirts & blouses", "ty_sweaters": "Sweaters & knits", "ty_heels": "Heels & pumps"});
Object.assign(T.fr, {"f_color": "Couleur", "f_cond": "État", "fMore": "Voir plus de marques", "fLess": "Voir moins", "av_in": "En stock", "av_order": "On peut la commander", "av_sale": "En solde", "av_newin": "Nouveautés", "sg_letter": "Tailles lettres (É.-U. / Canada)", "sg_womenNum": "Tailles femmes (É.-U. / Canada)", "sg_menWaist": "Tour de taille homme (pouces)", "sg_menChest": "Veston homme (poitrine)", "sg_womenShoe": "Chaussures femmes (É.-U. / Canada)", "sg_menShoe": "Chaussures hommes (É.-U. / Canada)", "sg_one": "Taille unique", "sg_all": "Tailles", "sg_other": "Autres tailles", "c_nwt": "Neuf avec étiquettes", "c_nwot": "Neuf sans étiquettes", "c_excellent": "Excellent", "c_verygood": "Très bon", "c_good": "Bon", "co_black": "Noir", "co_white": "Blanc", "co_cream": "Crème", "co_beige": "Beige", "co_camel": "Camel", "co_brown": "Brun", "co_grey": "Gris", "co_navy": "Marine", "co_blue": "Bleu", "co_green": "Vert", "co_red": "Rouge", "co_burgundy": "Bourgogne", "co_pink": "Rose", "co_purple": "Mauve", "co_yellow": "Jaune", "co_orange": "Orange", "co_gold": "Doré", "co_silver": "Argenté", "co_multi": "Multicolore", "ty_polos": "Polos", "ty_tanks": "Camisoles", "ty_crop": "Hauts courts", "ty_leggings": "Leggings", "ty_joggers": "Pantalons de jogging", "ty_parkas": "Parkas", "ty_trench": "Trench", "ty_denim": "Vestes en jean", "ty_bombers": "Blousons aviateur", "ty_vests": "Vestes sans manches", "ty_flats": "Ballerines", "ty_mules": "Mules", "ty_shoulder": "Sacs à l’épaule", "ty_mini": "Mini-sacs", "ty_backpacks": "Sacs à dos", "ty_beltbags": "Sacs banane", "ty_travel": "Voyage et week-end", "ty_hoodies": "Kangourous et cotons ouatés", "ty_shirts": "Chemises et blouses", "ty_sweaters": "Chandails et tricots", "ty_heels": "Talons et escarpins"});
var QUAL = ['prestige', 'signature', 'essential'];
var TYPES = { tops: ['sweaters', 'cardigans', 'shirts', 'tshirts', 'polos', 'hoodies', 'tanks', 'crop'],
  bottoms: ['trousers', 'jeans', 'skirts', 'shorts', 'leggings', 'joggers'],
  jackets: ['coats', 'puffers', 'parkas', 'trench', 'blazers', 'leather', 'denim', 'bombers', 'vests'],
  shoes: ['heels', 'boots', 'sneakers', 'dress', 'loafers', 'flats', 'mules', 'sandals'],
  purses: ['handbags', 'shoulder', 'crossbody', 'totes', 'clutches', 'mini', 'backpacks', 'beltbags', 'briefcases', 'travel'] };
var SZ_L = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL'], SZ_WN = ['00', '0', '2', '4', '6', '8', '10', '12', '14', '16'], SZ_MW = ['28', '29', '30', '31', '32', '33', '34', '36', '38', '40'],
  SZ_MC = ['36', '38', '40', '42', '44', '46'], SZ_WS = ['5', '5.5', '6', '6.5', '7', '7.5', '8', '8.5', '9', '9.5', '10', '11'], SZ_MS = ['7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12', '13'];
function pre(p, a) { return a.map(function (v) { return p + v; }); }
var SIZES = { tops: [['sg_letter', SZ_L]], jackets: [['sg_letter', SZ_L], ['sg_menChest', SZ_MC]], bottoms: [['sg_letter', SZ_L], ['sg_womenNum', SZ_WN], ['sg_menWaist', SZ_MW]],
  shoes: [['sg_womenShoe', pre('w:', SZ_WS)], ['sg_menShoe', pre('m:', SZ_MS)]], purses: [['sg_one', ['One size']]], accessories: [['sg_letter', ['XS', 'S', 'M', 'L', 'XL']], ['sg_one', ['One size']]] };
var COLORS = [['black', '#1A1A1A'], ['white', '#FFFFFF'], ['cream', '#EFE3CC'], ['beige', '#D8C3A0'], ['camel', '#B88A5A'], ['brown', '#6E4428'], ['grey', '#9A9A9A'], ['navy', '#1E2B4A'], ['blue', '#3E6FB0'],
  ['green', '#4E7A4A'], ['red', '#B23A33'], ['burgundy', '#6E1F2B'], ['pink', '#E5A3B5'], ['purple', '#6E4A8E'], ['yellow', '#E3C24B'], ['orange', '#D9783B'], ['gold', '#C9A24B'], ['silver', '#C4C4C4'], ['multi', 'conic-gradient(#B23A33,#E3C24B,#4E7A4A,#3E6FB0,#6E4A8E,#B23A33)']];
var CONDS = ['nwt', 'nwot', 'excellent', 'verygood', 'good'];
var BRANDS = ['Acne Studios', 'Alexander McQueen', 'Arc\'teryx', 'Balenciaga', 'Bottega Veneta', 'Burberry', 'Canada Goose', 'Cartier', 'Celine', 'Chanel', 'Christian Louboutin', 'Coach', 'Dior', 'Fendi', 'Givenchy',
  'Golden Goose', 'Gucci', 'Hermès', 'Jimmy Choo', 'Kate Spade', 'Loewe', 'Louis Vuitton', 'Mackage', 'Max Mara', 'Michael Kors', 'Miu Miu', 'Moncler', 'Off-White', 'Prada', 'Ralph Lauren', 'Ray-Ban', 'Rolex',
  'Saint Laurent', 'Stuart Weitzman', 'Tom Ford', 'Tory Burch', 'Valentino', 'Versace'];
function typeOf(it) { return it.cat === 'accessories' ? it.sub : it.type; }
function fEmpty() { return { size: [], lvl: [], q: [], brand: [], type: [], color: [], cond: [], avail: [] }; }
function sizeKey(it) { return it.cat === 'shoes' ? (it.gender === 'men' ? 'm:' : 'w:') + it.size : it.size; }
function fVal(it, k) { return k === 'size' ? sizeKey(it) : k === 'lvl' ? String(lvlOf(it)) : k === 'q' ? it.quality : k === 'brand' ? it.brand : k === 'type' ? typeOf(it) : k === 'color' ? it.color : k === 'cond' ? it.cond : null; }
function availOk(it, v) { return v === 'in' ? !isOut(it) : v === 'order' ? isOut(it) : v === 'sale' ? !!it.sale : v === 'newin' ? !!it.isNew : false; }
function fMatch(it, f, skip) {
  for (var k in f) {
    if (k === skip || !f[k].length) continue;
    if (k === 'avail') { if (!f.avail.some(function (v) { return availOk(it, v); })) return false; }
    else if (f[k].indexOf(fVal(it, k)) < 0) return false;
  }
  return true;
}
function fCount(f) { var n = 0; for (var k in f) n += f[k].length; return n; }
function fLabel(k, v) {
  if (k === 'lvl') return new Array(+v + 1).join('$');
  if (k === 'q') return t('q_' + v);
  if (k === 'type') return t(SUBS.indexOf(v) > -1 ? v : 'ty_' + v);
  if (k === 'avail') return t('av_' + v);
  if (k === 'color') return t('co_' + v);
  if (k === 'cond') return t('c_' + v);
  if (k === 'size') return t('size') + ' ' + (v.indexOf('w:') === 0 ? v.slice(2) + ' · ' + t('women') : v.indexOf('m:') === 0 ? v.slice(2) + ' · ' + t('men') : v);
  return v;
}
function sortItems(list) {
  var l = list.slice();
  if (S.sort === 'az') l.sort(function (a, b) { return (a.name + a.brand).localeCompare(b.name + b.brand); });
  else if (S.sort === 'lo' || S.sort === 'hi') l.sort(function (a, b) { var d = (lvlOf(a) || 9) - (lvlOf(b) || 9); return S.sort === 'lo' ? d : (lvlOf(b) || 0) - (lvlOf(a) || 0); });
  return l;
}
function fPanel(cat, sub, base, f, shownN) {
  function cnt(k, v) { var g = {}; for (var x in f) g[x] = f[x]; g[k] = [v]; return base.filter(function (i) { return fMatch(i, g, null); }).length; }
  function btn(k, v, inner, cls) {
    var on = f[k].indexOf(v) > -1, n = cnt(k, v);
    return '<button type="button" class="fp-o' + (on ? ' on' : '') + (cls ? ' ' + cls : '') + '" data-act="f-t" data-k="' + k + '" data-v="' + esc(v) + '" aria-pressed="' + on + '"' + (!on && !n ? ' disabled' : '') + '>' + inner + '<em>' + n + '</em></button>';
  }
  function sec(k, html, extra) { return '<section class="fp-sec"><h3>' + t('f_' + k) + (f[k] && f[k].length ? '<span class="fp-n">' + f[k].length + '</span>' : '') + '</h3>' + html + (extra || '') + '</section>'; }
  function row(k, vals, render, cls) { return '<div class="fp-opts' + (cls ? ' ' + cls : '') + '">' + vals.map(function (v) { return btn(k, v, render(v)); }).join('') + '</div>'; }
  var html = '';
  if (GCATS.indexOf(cat) > -1) html += '<section class="fp-sec"><h3>' + t('f_who') + '</h3><div class="fp-opts">' + ['', 'women', 'men'].map(function (g) {
    var on = (sub || '') === g; return '<a class="fp-o' + (on ? ' on' : '') + '" href="#/c/' + cat + (g ? '/' + g : '') + '" aria-current="' + (on ? 'page' : 'false') + '">' + (g ? riso(cat + (g === 'men' ? '_m' : '_w'), 30) : '') + '<span>' + t(g || 'allGender') + '</span></a>'; }).join('') + '</div></section>';
  var types = cat === 'accessories' ? SUBS : TYPES[cat];
  if (!types) { types = []; Object.keys(TYPES).forEach(function (c) { TYPES[c].forEach(function (ty) { if (types.indexOf(ty) < 0) types.push(ty); }); }); SUBS.forEach(function (x) { types.push(x); }); types = types.filter(function (ty) { return cnt('type', ty) || f.type.indexOf(ty) > -1; }); }
  html += sec('type', row('type', types, function (v) { return '<span>' + fLabel('type', v) + '</span>'; }));
  html += sec('q', row('q', QUAL, function (v) { return '<span class="q"><strong>' + t('q_' + v) + '</strong><small>' + t('q_' + v + '_d') + '</small></span>'; }, 'col'));
  html += sec('lvl', row('lvl', ['1', '2', '3'], function (v) { return ptag(+v); }));
  var groups = SIZES[cat];
  if (!groups) { var all = []; base.forEach(function (i) { var k = sizeKey(i); if (k && all.indexOf(k) < 0) all.push(k); }); groups = [['sg_all', all]]; }
  var known = []; groups.forEach(function (g) { known = known.concat(g[1]); });
  var other = []; base.forEach(function (i) { var k = sizeKey(i); if (k && known.indexOf(k) < 0 && other.indexOf(k) < 0) other.push(k); });
  if (other.length) groups = groups.concat([['sg_other', other]]);
  html += sec('size', groups.map(function (g) { return (groups.length > 1 ? '<p class="fp-sub">' + t(g[0]) + '</p>' : '') + row('size', g[1], function (v) { return '<span>' + esc(v.replace(/^[wm]:/, '')) + '</span>'; }, 'sz'); }).join(''));
  html += sec('color', '<div class="fp-opts sw">' + COLORS.map(function (c) { return btn('color', c[0], '<i style="background:' + c[1] + '"></i><span>' + t('co_' + c[0]) + '</span>', 'swc'); }).join('') + '</div>');
  html += sec('cond', row('cond', CONDS, function (v) { return '<span>' + t('c_' + v) + '</span>'; }));
  var brands = BRANDS.slice(); base.forEach(function (i) { if (i.brand && brands.indexOf(i.brand) < 0) brands.push(i.brand); });
  brands.sort(function (x, y) { return (cnt('brand', y) - cnt('brand', x)) || x.localeCompare(y); });
  f.brand.forEach(function (b) { var ix = brands.indexOf(b); if (ix > 9) { brands.splice(ix, 1); brands.unshift(b); } });
  var shownB = S.fMoreB ? brands : brands.slice(0, 10);
  html += sec('brand', row('brand', shownB, function (v) { return '<span>' + esc(v) + '</span>'; }), brands.length > 10 ? '<button type="button" class="btn-link fp-more" data-act="f-moreb">' + (S.fMoreB ? t('fLess') : t('fMore') + ' (' + (brands.length - 10) + ')') + '</button>' : '');
  html += sec('avail', '<div class="fp-opts">' + ['in', 'order', 'sale', 'newin'].map(function (v) { return btn('avail', v, '<span>' + t('av_' + v) + '</span>'); }).join('') + '</div>');
  html += '<section class="fp-sec"><h3>' + t('sort') + '</h3><div class="fp-opts">' + [['new', 'sortNew'], ['lo', 'sortLo'], ['hi', 'sortHi'], ['az', 'sortAz']].map(function (o) {
    var on = (S.sort || 'new') === o[0]; return '<button type="button" class="fp-o' + (on ? ' on' : '') + '" data-act="f-sort" data-v="' + o[0] + '" aria-pressed="' + on + '"><span>' + t(o[1]) + '</span></button>'; }).join('') + '</div></section>';
  return '<div class="fp-wrap' + (S.fAnim ? ' anim' : '') + '"><div class="fp-back" data-act="f-close"></div><aside class="fpanel" role="dialog" aria-modal="true" aria-labelledby="fp-h">' +
    '<div class="fp-head"><h2 id="fp-h">' + ico('filter', 22, 1.5) + t('filters') + '</h2><button type="button" class="fp-x" data-act="f-close" aria-label="' + t('armX') + '">' + ico('close', 22, 1.6) + '</button></div>' +
    '<div class="fp-body">' + html + '</div>' +
    '<div class="fp-foot"><button type="button" class="btn-link" data-act="f-clear"' + (fCount(f) ? '' : ' disabled') + '>' + t('clearAll') + '</button><button type="button" class="btn" data-act="f-close">' + t('fShow') + ' ' + plural(shownN) + '</button></div></aside></div>';
}
function pageCat(r) {
  var cat = r.cat, sub = r.sub, list, title, parts;
  if (cat === 'all') { list = ITEMS; title = t('all'); parts = [[title]]; }
  else if (cat === 'new') { list = ITEMS.filter(function (i) { return i.isNew; }); title = t('new'); parts = [[title]]; }
  else if (cat === 'classics' || cat === 'sale') { list = listFor(cat); title = t(cat); parts = [[title]]; }
  else if (CATS.indexOf(cat) > -1) {
    list = ITEMS.filter(function (i) { return i.cat === cat; }); title = t(cat); parts = [[title]];
    if (sub && SUBS.indexOf(sub) > -1) { list = list.filter(function (i) { return i.sub === sub; }); title = t(sub); parts = [[t(cat), '#/c/' + cat], [title]]; }
    else if (sub === 'women' || sub === 'men') { list = list.filter(function (i) { return !i.gender || i.gender === sub || i.gender === 'unisex'; }); title = t(cat) + ' · ' + t(sub); parts = [[t(cat), '#/c/' + cat], [t(sub)]]; }
  } else return page404();
  if (S.fCat !== cat) { S.f = fEmpty(); S.fCat = cat; S.fOpen = false; S.fMoreB = false; }
  var f = S.f, shown = sortItems(list.filter(function (i) { return fMatch(i, f, null); }));
  var icoName = (SUBS.indexOf(sub) > -1 && sub) || (CATS.indexOf(cat) > -1 ? cat : cat === 'new' ? 'new' : cat === 'classics' ? 'star' : cat === 'sale' ? 'tag' : 'all');
  var quick = GCATS.indexOf(cat) > -1 ? ['', 'women', 'men'].map(function (g) { var on = (sub || '') === g; return '<a class="chip' + (on ? ' on' : '') + '" href="#/c/' + cat + (g ? '/' + g : '') + '" aria-current="' + (on ? 'page' : 'false') + '">' + (g ? riso(cat + (g === 'men' ? '_m' : '_w'), 24) : '') + '<span>' + t(g || 'allGender') + '</span></a>'; }).join('') : '';
  if (cat === 'accessories') quick = '<a class="chip' + (!sub ? ' on' : '') + '" href="#/c/accessories"><span>' + t('all') + '</span></a>' + SUBS.map(function (k) { return '<a class="chip' + (sub === k ? ' on' : '') + '" href="#/c/accessories/' + k + '">' + riso(k, 24) + '<span>' + t(k) + '</span></a>'; }).join('');
  var n = fCount(f);
  var tags = [];
  for (var k in f) f[k].forEach(function (v) { tags.push('<button type="button" class="ftag" data-act="f-t" data-k="' + k + '" data-v="' + esc(v) + '" aria-label="' + t('remove') + ': ' + esc(fLabel(k, v)) + '">' + (k === 'lvl' ? ptag(+v) : '<span>' + esc(fLabel(k, v)) + '</span>') + ico('close', 14, 2) + '</button>'); });
  var bar = '<div class="fbar"><button type="button" class="fbtn" data-act="f-open" aria-haspopup="dialog">' + ico('filter', 18, 1.6) + '<span>' + t('filters') + '</span>' + (n ? '<b>' + n + '</b>' : '') + '</button>' +
    (quick ? '<div class="chips scroll fquick">' + quick + '</div>' : '') + '<span class="count">' + plural(shown.length) + '</span></div>' +
    (tags.length ? '<div class="ftags">' + tags.join('') + '<button type="button" class="btn-link" data-act="f-clear">' + t('clearAll') + '</button></div>' : '');
  return '<main id="main" tabindex="-1" class="wrap page">' + crumbs(parts) +
    '<div class="cat-head"><div class="cat-title"><span class="cat-ico fx" style="color:var(--caramel)">' + ico(icoName, 44, 1.2) + '</span><div><h1>' + title + '</h1></div></div></div>' +
    bar + '<div class="bar"></div>' +
    (shown.length ? grid(shown) : empty(t('noPieces'), t('noPiecesP'))) + looking() + '</main>' +
    (S.fOpen ? fPanel(cat, sub, list, f, shown.length) : '');
}
function pageItem(r) {
  var it = byId(r.id); if (!it) return pageError(t('e404T'), t('itemGone'), '<button class="btn-o" data-act="ask-general">' + t('goneAsk') + '</button>');
  var on = isFav(it.id), inC = isInCart(it.id);
  var photos = it.photos || [];
  var slots = ['slotFront', 'slotBack', 'slotDetail', 'slotLabel'];
  var thumbs = !photos.length ? '' : '<div class="thumbs">' + photos.slice(0, 4).map(function (p, i) { return '<button data-act="photo" data-i="' + i + '" aria-pressed="' + (i === (S.photo || 0)) + '" aria-label="Photo ' + (i + 1) + '"><img src="assets/items/' + esc(p) + '" alt=""></button>'; }).join('') +
    slots.slice(Math.min(photos.length, 4)).map(function (k) { return '<span class="slot" aria-hidden="true">' + ico('new', 18, 1.3) + '<em>' + t(k) + '</em></span>'; }).join('') + '</div>';
  var incl = it.included && it.included.length ? '<ul class="incl">' + it.included.map(function (x) { return '<li>' + ico('check', 18, 1.8) + '<span>' + esc(x) + '</span></li>'; }).join('') + '</ul>' : '<p class="muted" style="margin:0">' + t('incNone') + '</p>';
  var gal = '<section class="pics" aria-labelledby="pics-h"><div class="row-head"><h2 class="title" id="pics-h">' + t('photosT') + '</h2>' + (photos.length ? '<span class="count">' + photos.length + ' ' + t('photosN') + '</span>' : '') + '</div>' +
    (photos.length ? '<div class="pics-grid">' + photos.map(function (p, i) { return '<button data-act="lb" data-i="' + i + '" aria-label="' + t('viewPhoto') + ' ' + (i + 1) + '"><img src="assets/items/' + esc(p) + '" alt="' + esc(it.name) + ' · ' + (i + 1) + '" loading="lazy"></button>'; }).join('') + '</div>'
      : '<div class="pics-grid empty-pics">' + slots.map(function (k) { return '<div class="slot big"><span style="color:var(--caramel)">' + ico(it.sub || it.cat, 44, 1) + '</span><em>' + t(k) + '</em></div>'; }).join('') + '</div><p class="muted" style="margin:14px 0 0">' + t('photosNone') + '</p>') + '</section>';
  var lb = (S.lb !== null && photos.length) ? '<div class="lb" role="dialog" aria-modal="true" aria-label="' + t('photosT') + '"><button class="lb-x" data-act="lb-close" aria-label="' + t('lbClose') + '">' + ico('close', 26, 1.6) + '</button>' +
    (photos.length > 1 ? '<button class="lb-nav prev" data-act="lb-step" data-d="-1" aria-label="' + t('lbPrev') + '">' + ico('back', 28, 1.6) + '</button><button class="lb-nav next" data-act="lb-step" data-d="1" aria-label="' + t('lbNext') + '">' + ico('back', 28, 1.6) + '</button>' : '') +
    '<img src="assets/items/' + esc(photos[S.lb]) + '" alt="' + esc(it.name) + ' · ' + (S.lb + 1) + '"><p class="lb-n">' + (S.lb + 1) + ' / ' + photos.length + '</p></div>' : '';
  var main = photos.length ? '<button class="ph-open" data-act="lb" data-i="' + Math.min(S.photo || 0, photos.length - 1) + '" aria-label="' + t('viewPhoto') + '"><img src="assets/items/' + esc(photos[Math.min(S.photo || 0, photos.length - 1)]) + '" alt="' + esc(it.brand + ' ' + it.name) + '"></button>' : '<span style="color:var(--caramel)">' + ico(it.sub || it.cat, 140, 0.9) + '</span>';
  var related = ITEMS.filter(function (i) { return i.cat === it.cat && i.id !== it.id; }).slice(0, 4);
  var parts = [[t(it.cat), '#/c/' + it.cat]]; if (it.sub) parts.push([t(it.sub), '#/c/accessories/' + it.sub]); parts.push([esc(it.name)]);
  return '<main id="main" tabindex="-1" class="wrap page">' + crumbs(parts) +
    '<div class="item-wrap"><div class="gallery"><div class="ph" style="aspect-ratio:4/5">' + main + (isOut(it) ? '<span class="new out">' + t('outBadge') + '</span>' : it.isNew ? '<span class="new">' + t('new') + '</span>' : '') + '</div>' + thumbs + '</div>' +
    '<div class="info"><p class="brand" style="margin:0">' + esc(it.brand) + '</p><h1>' + esc(it.name) + '</h1><div class="pline">' + (lvlOf(it) ? '<span role="img" aria-label="' + lvlLabel(lvlOf(it)) + '">' + ptag(lvlOf(it)) + '</span>' : '') + '<p class="serif" style="margin:0;font-size:28px">' + t('priceReq') + '</p></div>' + (lvlOf(it) ? '<p class="muted lvl-note">' + t('lvlNote') + ' <a href="#/how">' + t('lvlMore') + '</a></p>' : '') +
    '<dl><dt>' + t('size') + '</dt><dd>' + esc(it.size) + '</dd><dt>' + t('condition') + '</dt><dd>' + esc(it.cond ? t('c_' + it.cond) : it.condition) + '</dd>' + (it.color ? '<dt>' + t('f_color') + '</dt><dd>' + t('co_' + it.color) + '</dd>' : '') + (it.quality ? '<dt>' + t('qualityLbl') + '</dt><dd>' + t('q_' + it.quality) + '</dd>' : '') + '<dt>' + t('category') + '</dt><dd>' + esc(catLabel(it)) + '</dd><dt>' + t('ref') + '</dt><dd>' + esc(it.id) + '</dd></dl>' +
    (it.details ? '<p class="muted" style="margin:0">' + esc(it.details) + '</p>' : '') +
    '<div class="inc"><h2 class="inc-h">' + ico('bag', 20, 1.5) + t('incT') + '</h2>' + incl + '</div>' +
    (isOut(it) ? '<div class="outbox"><span class="fx" style="color:var(--caramel)">' + ico('truck', 26, 1.4) + '</span><div><strong>' + t('outT') + '</strong><p>' + t('outP') + '</p></div></div>' : '') +
    '<div class="actions"><button class="btn cartbtn" data-act="cart" data-id="' + esc(it.id) + '" aria-pressed="' + inC + '">' + ico(inC ? 'check' : 'bag', 20, 1.5) + (inC ? t('inCart') + ' · ' + t('removeCart') : t(isOut(it) ? 'orderItBtn' : 'addCart')) + '</button>' +
    '<button class="btn-o" data-act="fav" data-id="' + esc(it.id) + '" aria-pressed="' + on + '">' + ico('heart', 20, 1.5, on ? 'currentColor' : 'none') + (on ? t('saved') : t('save')) + '</button>' +
    '<button class="btn-o" data-act="ask" data-id="' + esc(it.id) + '">' + ico('message', 20, 1.5) + t('askPiece') + '</button></div>' +
    '<p class="note">' + ico('pin', 18, 1.5) + '<span>' + t('byAppt') + '</span></p></div></div>' +
    gal + lb +
    (related.length ? '<section style="padding-top:32px"><h2 class="title" style="margin-bottom:24px">' + t('related') + '</h2>' + grid(related) + '</section>' : '') + '</main>';
}

function pageFavs() {
  var list = favs.map(byId).filter(Boolean);
  var cats = CATS.filter(function (c) { return list.some(function (i) { return i.cat === c; }); });
  if (S.favCat !== 'all' && cats.indexOf(S.favCat) < 0) S.favCat = 'all';
  var shown = S.favCat === 'all' ? list : list.filter(function (i) { return i.cat === S.favCat; });
  var tabs = list.length ? '<div class="chips scroll" role="tablist"><button class="chip' + (S.favCat === 'all' ? ' on' : '') + '" role="tab" aria-selected="' + (S.favCat === 'all') + '" data-act="favcat" data-c="all">' + t('all') + ' (' + list.length + ')</button>' +
    cats.map(function (c) { return '<button class="chip' + (S.favCat === c ? ' on' : '') + '" role="tab" aria-selected="' + (S.favCat === c) + '" data-act="favcat" data-c="' + c + '">' + t(c) + ' (' + list.filter(function (i) { return i.cat === c; }).length + ')</button>'; }).join('') + '</div>' : '';
  return '<main id="main" tabindex="-1" class="wrap page">' + crumbs([[t('favourites')]]) +
    '<div class="cat-head"><div class="cat-title"><span class="cat-ico fx" style="color:var(--caramel)">' + ico('heart', 44, 1.2) + '</span><div><h1>' + t('favT') + '</h1><p class="count">' + plural(list.length) + ' · ' + t('favNote') + '</p></div></div>' +
    (list.length ? '<div class="hero-btns" style="padding:0"><button class="btn" data-act="cart-all">' + ico('bag', 20, 1.5) + t('addAllCart') + '</button><button class="btn-o" data-act="ask-favs">' + ico('message', 20, 1.5) + t('askAllFav') + '</button></div>' : '') + '</div>' + tabs +
    (shown.length ? grid(shown) : '<div class="empty"><span style="color:var(--caramel)">' + ico('heart', 40, 1.2) + '</span><h2 class="serif" style="margin:0;font-size:30px">' + t('favEmpty') + '</h2><p class="muted">' + t('favEmptyP') + '</p><a class="btn" href="#/c/all">' + t('browse') + '</a></div>') + '</main>';
}

function searchResults() {
  var q = S.q.trim().toLowerCase();
  if (!q) return '<p class="muted">' + t('searchHint') + '</p>';
  var words = q.split(/\s+/);
  var res = ITEMS.filter(function (i) {
    var hay = [i.id, i.brand, i.name, i.size, i.condition, i.details, t(i.cat), i.cat, i.sub ? t(i.sub) : '', i.sub || ''].join(' ').toLowerCase();
    return words.every(function (w) { return hay.indexOf(w) > -1; });
  });
  return '<p class="count">' + plural(res.length) + '</p>' + (res.length ? grid(res) : empty(t('searchNone'), ''));
}
function pageSearch() {
  return '<main id="main" tabindex="-1" class="wrap page">' + crumbs([[t('search')]]) + '<h1>' + t('searchT') + '</h1>' +
    '<div class="search-box">' + ico('search', 24) + '<input type="search" id="q" data-act="q" value="' + esc(S.q) + '" placeholder="' + t('searchPh') + '" aria-label="' + t('searchPh') + '" autocomplete="off"></div>' +
    '<div id="results">' + searchResults() + '</div></main>';
}

function pageBook() {
  var c = CONFIG, f = S.form, er = S.errors;
  var head = crumbs([[t('bookVisit')]]) + '<h1>' + t('bookT') + '</h1><p class="muted" style="margin:0">' + t('bookP') + '</p>';
  if (c.calendly) {
    return '<main id="main" tabindex="-1" class="wrap page book">' + head + '<iframe class="cal" src="' + esc(c.calendly) + '" title="' + t('bookT') + '" loading="lazy"></iframe><a class="btn-link" href="' + esc(c.calendly) + '" target="_blank" rel="noopener">' + t('openCal') + '</a><p class="note">' + t('privNote') + ' <a href="#/privacy">' + t('privLink') + '</a></p></main>';
  }
  if (S.booked) {
    return '<main id="main" tabindex="-1" class="wrap page book">' + head + '<div class="empty" style="align-items:flex-start;text-align:left"><h2 class="serif" style="margin:0;font-size:30px">' + t('sentT') + '</h2><p>' + t('sentP') + '</p><pre style="white-space:pre-wrap;margin:0;font:inherit;background:var(--linen);padding:14px;width:100%">' + esc(S.booked.body) + '</pre>' +
      '<div class="hero-btns" style="width:100%"><button class="btn" data-act="copy-booking">' + (S.copied ? t('copied') : t('copyMsg')) + '</button>' + (c.instagram ? '<a class="btn-o" href="' + igUrl() + '" target="_blank" rel="noopener">' + t('viaIg') + '</a>' : '') + '</div></div></main>';
  }
  var min = new Date(Date.now() + 864e5), minS = min.getFullYear() + '-' + ('0' + (min.getMonth() + 1)).slice(-2) + '-' + ('0' + min.getDate()).slice(-2);
  var times = (c.bookingTimes || []).map(function (tm) { return '<button type="button" class="chip' + (f.time === tm ? ' on' : '') + '" data-act="time" data-t="' + tm + '" aria-pressed="' + (f.time === tm) + '">' + tm + '</button>'; }).join('');
  function fld(id, label, type, extra) { return '<label class="field">' + label + '<input id="f-' + id + '" name="' + id + '" type="' + type + '" value="' + esc(f[id]) + '" ' + (extra || '') + (er[id] ? ' aria-invalid="true" aria-describedby="e-' + id + '"' : '') + '>' + (er[id] ? '<span class="alert" id="e-' + id + '" role="alert" style="text-transform:none;letter-spacing:0">' + er[id] + '</span>' : '') + '</label>'; }
  return '<main id="main" tabindex="-1" class="wrap page book">' + head +
    '<form data-act="book" novalidate style="display:flex;flex-direction:column;gap:20px">' + errSummary(er, ['name', 'email', 'date', 'time']) + '<div class="fields">' + fld('name', t('fName'), 'text', 'autocomplete="name"') + fld('email', t('fEmail'), 'email', 'autocomplete="email" inputmode="email"') + '</div>' +
    '<div class="fields">' + fld('phone', t('fPhone'), 'tel', 'autocomplete="tel"') + fld('date', t('fDate'), 'date', 'min="' + minS + '"') + '</div>' +
    '<fieldset><legend>' + t('fTime') + '</legend><div class="chips">' + times + '</div>' + (er.time ? '<p class="alert" role="alert">' + er.time + '</p>' : '') + '</fieldset>' +
    '<label class="field">' + t('fNote') + '<input id="f-note" name="note" type="text" value="' + esc(f.note) + '"></label>' +
    '<button class="btn" type="submit">' + t('send') + '</button><p class="note">' + t('privNote') + ' <a href="#/privacy">' + t('privLink') + '</a></p></form></main>';
}

function pagePrivacy() {
  var secs = T[lang].privBody(CONFIG.privacyContact || { name: '', email: CONFIG.email });
  return '<main id="main" tabindex="-1" class="wrap page">' + crumbs([[t('privT')]]) + '<h1>' + t('privT') + '</h1><p class="muted" style="margin:0">' + t('privUpd') + '</p><div class="prose">' +
    secs.map(function (s) { return '<h2>' + s[0] + '</h2><p>' + esc(s[1]) + '</p>'; }).join('') + '</div></main>';
}

/* ---------- cart ---------- */
function cartItems() { return cart.map(byId).filter(Boolean); }
function cartBtn() {
  return '<a class="icon-btn" href="#/cart" aria-label="' + t('cart') + (cart.length ? ' (' + cart.length + ')' : '') + '">' + ico('bag', 24) + (cart.length ? '<span class="badge">' + cart.length + '</span>' : '') + '</a>';
}
function cartRow(it) {
  return '<div class="cart-row"><a class="cart-th" href="#/p/' + encodeURIComponent(it.id) + '"><span class="ph">' + photoOf(it) + '</span></a><div class="cart-info"><span class="brand" style="margin:0">' + esc(it.brand) + '</span><a class="pname" href="#/p/' + encodeURIComponent(it.id) + '" style="color:inherit;text-decoration:none">' + esc(it.name) + '</a><span class="meta">' + esc(it.size) + ((it.cond || it.condition) ? ' · ' + esc(it.cond ? t('c_' + it.cond) : it.condition) : '') + '<br>' + (isOut(it) ? '<em class="special-tag">' + t('specialTag') + '</em>' : t('priceReq')) + '</span></div>' +
    '<button class="icon-btn" data-act="cart-remove" data-id="' + esc(it.id) + '" aria-label="' + t('removeCart') + ': ' + esc(it.name) + '">' + ico('trash', 22, 1.4) + '</button></div>';
}
function cartFieldHtml(id, label, type, extra) {
  var er = S.cartErr[id];
  return '<label class="field">' + label + '<input id="c-' + id + '" type="' + type + '" value="' + esc(S.C[id]) + '" ' + (extra || '') + (er ? ' aria-invalid="true" aria-describedby="ce-' + id + '"' : '') + '>' + (er ? '<span class="alert" id="ce-' + id + '" role="alert" style="text-transform:none;letter-spacing:0">' + er + '</span>' : '') + '</label>';
}
function pageCart() {
  var head = crumbs([[t('cart')]]);
  if (!A.loaded) loadMe();
  else if (A.me && A.me.user.role !== 'admin' && !S.C.filled) { var mu = A.me.user; S.C.filled = true; if (!S.C.name) S.C.name = mu.name || ''; if (!S.C.email) S.C.email = mu.email || ''; if (!S.C.phone) S.C.phone = mu.phone || ''; }
  if (S.sent) {
    var nx = [0, 2, 3].map(function (i, k) { return '<li>' + esc(t('sTitle')[i]) + '</li>'; }).join('');
    return '<main id="main" tabindex="-1" class="wrap page book">' + head + '<div class="done"><span class="done-ico" style="color:var(--caramel)">' + ico('check', 56, 1.4) + '</span><h1>' + t('sentCartT') + '</h1><p>' + esc(S.sent.mailed ? t('sentCartP2')(S.sent.email) : t('sentCartP')(S.sent.email)) + '</p>' +
      '<p class="refbox"><span class="eyebrow">' + t('refL') + '</span><strong class="serif">' + esc(S.sent.ref) + '</strong></p><p class="muted" style="margin:0">' + t('refNote') + '</p>' + pClaimCard(S.sent) +
      '<div class="hero-btns" style="width:100%"><a class="btn" href="#/how">' + t('howNav') + '</a><a class="btn-o" href="#/c/all">' + t('browse') + '</a></div></div></main>';
  }
  var items = cartItems();
  if (!items.length) {
    return '<main id="main" tabindex="-1" class="wrap page">' + head + '<h1>' + t('cartT') + '</h1>' + '<div class="empty"><span style="color:var(--caramel)">' + ico('bag', 44, 1.2) + '</span><h2 class="serif" style="margin:0;font-size:30px">' + t('cartEmpty') + '</h2><p class="muted">' + t('cartEmptyP') + '</p><a class="btn" href="#/c/all">' + t('browse') + '</a></div></main>';
  }
  var C = S.C, er = S.cartErr;
  var methods = '<fieldset><legend id="m-l">' + t('methodT') + '</legend><div class="mopts" role="radiogroup" aria-labelledby="m-l">' +
    [['pickup', 'pin'], ['delivery', 'truck']].map(function (m) { var on = C.method === m[0]; return '<button type="button" class="mopt' + (on ? ' on' : '') + '" role="radio" aria-checked="' + on + '" data-act="method" data-m="' + m[0] + '"><span class="fx">' + ico(m[1], 30, 1.3) + '</span><strong>' + t(m[0]) + '</strong><span>' + t(m[0] + 'P') + '</span></button>'; }).join('') + '</div>' + (er.method ? '<p class="alert" role="alert">' + er.method + '</p>' : '') + '</fieldset>';
  var place = C.method === 'delivery' ? cartFieldHtml('place', t('fPlace'), 'text', 'autocomplete="address-level2"') : '';
  return '<main id="main" tabindex="-1" class="wrap page">' + head + '<div class="cat-head"><div class="cat-title"><span class="cat-ico fx" style="color:var(--caramel)">' + ico('bag', 44, 1.2) + '</span><div><h1>' + t('cartT') + '</h1><p class="count">' + plural(items.length) + '</p></div></div></div>' +
    '<p class="hint">' + ico('new', 20, 1.4) + '<span>' + t('cartHint') + '</span></p>' + (items.some(isOut) ? '<p class="hint">' + ico('truck', 20, 1.4) + '<span>' + t('cartSpecial') + '</span></p>' : '') +
    '<div class="cart-grid"><div class="cart-list">' + items.map(cartRow).join('') + '<a class="btn-link" href="#/c/all" style="margin-top:12px">' + t('browse') + '</a></div>' +
    '<form class="cart-form" data-act="cart-send" novalidate>' + errSummary(er, ['method', 'place', 'name', 'email']) + methods + place +
    '<h2 class="serif" style="margin:6px 0 0;font-size:26px;font-weight:400">' + t('yourDetails') + '</h2>' +
    '<div class="fields">' + cartFieldHtml('name', t('fName'), 'text', 'autocomplete="name"') + cartFieldHtml('email', t('fEmail'), 'email', 'autocomplete="email" inputmode="email"') + '</div>' +
    cartFieldHtml('phone', t('fPhone'), 'tel', 'autocomplete="tel"') + cartFieldHtml('note', t('fNote'), 'text') +
    '<input class="hp" id="c-website" type="text" tabindex="-1" autocomplete="off" aria-hidden="true">' +
    '<p class="note">' + ico('check', 18, 1.5) + '<span>' + t('cartNote') + '</span></p>' +
    (S.fail ? '<div class="alert" role="alert" id="errsum" tabindex="-1"><strong>' + t('failTitle') + '</strong><p style="margin:6px 0 8px">' + failText(S.failCode, 'cart') + '</p><button type="button" class="btn-link" data-act="cart-mail" style="min-height:36px">' + t('sendByMail') + '</button></div>' : '') +
    '<button class="btn" type="submit"' + (S.sending ? ' disabled' : '') + '>' + ico('mail', 20, 1.5) + (S.sending ? t('sending') : t('sendReq')) + '</button>' +
    '<p class="note" style="font-size:13px">' + t('privNote') + ' <a href="#/privacy">' + t('privLink') + '</a></p></form></div></main>';
}
function cartText() {
  var C = S.C, fr = lang === 'fr';
  return (fr ? 'Demande · MtlMaison' : 'Request · MtlMaison') + '\n\n' + (fr ? 'Nom : ' : 'Name: ') + C.name.trim() + '\n' + (fr ? 'Courriel : ' : 'Email: ') + C.email.trim() + '\n' + (C.phone.trim() ? (fr ? 'Téléphone : ' : 'Phone: ') + C.phone.trim() + '\n' : '') +
    (fr ? 'Mode : ' : 'Method: ') + (C.method === 'delivery' ? t('delivery') + (C.place.trim() ? ' (' + C.place.trim() + ')' : '') : t('pickup')) + '\n' + (C.note.trim() ? '\n' + C.note.trim() + '\n' : '') + '\n' + (fr ? 'Pièces :' : 'Pieces:') + '\n' + cartItems().map(function (i) { return '- ' + itemLabel(i) + (isOut(i) ? ' [' + t('specialTag') + ']' : ''); }).join('\n');
}

/* ---------- how it works ---------- */
function pageHow() {
  var H = S.how, n = 4, i = H.step, icons = ['bag', 'mail', 'new', 'check'];
  var stp = t('sLabel').map(function (l, k) {
    return '<button class="stp' + (k === i ? ' on' : '') + (k < i ? ' done' : '') + '" role="tab" aria-selected="' + (k === i) + '" data-act="how-step" data-s="' + k + '"><span class="num">' + (k < i ? ico('check', 18, 2) : (k + 1)) + '</span><span class="lb">' + l + '</span></button>';
  }).join('');
  var extra = '';
  if (i === 1) {
    extra = '<div class="chips" style="margin-top:6px"><button class="chip' + (H.method === 'pickup' ? ' on' : '') + '" data-act="how-method" data-m="pickup" aria-pressed="' + (H.method === 'pickup') + '">' + ico('pin', 18, 1.5) + t('pickup') + '</button><button class="chip' + (H.method === 'delivery' ? ' on' : '') + '" data-act="how-method" data-m="delivery" aria-pressed="' + (H.method === 'delivery') + '">' + ico('truck', 18, 1.5) + t('delivery') + '</button></div><p class="msg" style="margin:0">' + t(H.method + 'Detail') + '</p>';
  } else if (i === 3) {
    extra = '<div class="chips"><button class="chip' + (H.branch === 'in' ? ' on' : '') + '" data-act="how-branch" data-b="in" aria-pressed="' + (H.branch === 'in') + '">' + ico('check', 18, 1.6) + t('branchIn') + '</button><button class="chip' + (H.branch === 'change' ? ' on' : '') + '" data-act="how-branch" data-b="change" aria-pressed="' + (H.branch === 'change') + '">' + ico('message', 18, 1.5) + t('branchChange') + '</button></div><p class="msg" style="margin:0">' + t(H.branch === 'in' ? 'inText' : 'changeText') + '</p>';
  }
  var faq = t('faq').map(function (q) { return '<details class="faq"><summary>' + q[0] + '<span class="chev">' + ico('chevron', 20, 1.6) + '</span></summary><p>' + q[1] + '</p></details>'; }).join('');
  return '<main id="main" tabindex="-1" class="wrap page how">' + crumbs([[t('howNav')]]) + '<h1>' + t('howNav') + '</h1><p class="muted" style="margin:0;max-width:34em">' + t('howLead') + '</p>' +
    '<div class="stepper" role="tablist" style="--p:' + (i / (n - 1) * 100) + '%"><div class="track"><div class="fill"></div></div>' + stp + '</div>' +
    '<section class="how-panel" role="tabpanel"><span class="how-ico fx" style="color:var(--caramel)">' + ico(icons[i], 56, 1.1) + '</span><div class="how-body"><p class="eyebrow">' + t('stepOf')(i + 1, n) + '</p><h2 class="serif">' + t('sTitle')[i] + '</h2><p>' + t('sText')[i] + '</p>' + extra + '</div></section>' +
    '<div class="how-nav"><button class="btn-o" data-act="how-go" data-d="-1"' + (i === 0 ? ' disabled' : '') + '>' + t('back') + '</button>' + (i < n - 1 ? '<button class="btn" data-act="how-go" data-d="1">' + t('next') + '</button>' : '<a class="btn" href="#/c/all">' + t('browse') + '</a>') + '</div>' +
    '<h2 class="title" style="margin-top:28px">' + t('faqT') + '</h2><div class="faqs">' + faq + '</div></main>';
}

/* ---------- reply (I'm in / changes) ---------- */
function pageReply(r) {
  var R = S.reply;
  if (r.ref && !R.ref) R.ref = r.ref.toUpperCase();
  var er = R.err;
  var head = crumbs([[t('replyT')]]) + '<h1>' + t('replyT') + '</h1>';
  if (R.done) {
    return '<main id="main" tabindex="-1" class="wrap page book">' + head + '<div class="done"><span class="done-ico" style="color:var(--caramel)">' + ico('check', 56, 1.4) + '</span><p>' + t(R.done === 'in' ? 'doneIn' : 'doneChange') + '</p><a class="btn" href="#/">' + t('backHome') + '</a></div></main>';
  }
  var ch = [['in', 'check', 'imIn', 'imInP'], ['change', 'message', 'wantChanges', 'wantChangesP']].map(function (c) { var on = R.choice === c[0]; return '<button type="button" class="mopt' + (on ? ' on' : '') + '" role="radio" aria-checked="' + on + '" data-act="reply-choice" data-c="' + c[0] + '"><span class="fx">' + ico(c[1], 30, 1.4) + '</span><strong>' + t(c[2]) + '</strong><span>' + t(c[3]) + '</span></button>'; }).join('');
  function fl(id, label, type, extra) { return '<label class="field">' + label + '<input id="r-' + id + '" type="' + type + '" value="' + esc(R[id]) + '" ' + (extra || '') + (er[id] ? ' aria-invalid="true"' : '') + '>' + (er[id] ? '<span class="alert" role="alert" style="text-transform:none;letter-spacing:0">' + er[id] + '</span>' : '') + '</label>'; }
  return '<main id="main" tabindex="-1" class="wrap page book">' + head + '<p class="muted" style="margin:0">' + t('replyAsk') + '</p>' +
    '<form data-act="reply-send" novalidate style="display:flex;flex-direction:column;gap:18px">' + errSummary(er, ['choice', 'ref', 'msg', 'email']) + '<div class="mopts" role="radiogroup" id="r-choice">' + ch + '</div>' +
    fl('ref', t('fRef'), 'text', 'autocomplete="off" autocapitalize="characters"') +
    (R.choice === 'change' ? '<label class="field">' + t('fChange') + '<textarea id="r-msg" rows="4"' + (er.msg ? ' aria-invalid="true"' : '') + '>' + esc(R.msg) + '</textarea>' + (er.msg ? '<span class="alert" role="alert" style="text-transform:none;letter-spacing:0">' + er.msg + '</span>' : '') + '</label>' : '') +
    fl('email', t('fOptEmail'), 'email', 'autocomplete="email" inputmode="email"') +
    '<input class="hp" id="r-website" type="text" tabindex="-1" autocomplete="off" aria-hidden="true">' +
    (R.fail ? '<div class="alert" role="alert" id="errsum" tabindex="-1"><strong>' + t('failTitle') + '</strong><p style="margin:6px 0 0">' + failText(R.failCode, 'reply') + '</p></div>' : '') +
    '<button class="btn" type="submit"' + (R.sending ? ' disabled' : '') + '>' + (R.sending ? t('sending') : R.choice === 'change' ? t('sendChanges') : t('confirmIn')) + '</button></form></main>';
}


function errSummary(errs, order) {
  var keys = order.filter(function (k) { return errs[k]; });
  if (!keys.length) return '';
  var title = keys.length === 1 ? t('errSumOne') : t('errSumMany')(keys.length);
  return '<div class="alert errsum" id="errsum" role="alert" tabindex="-1"><strong>' + title + '</strong><ul>' +
    keys.map(function (k) { return '<li><a href="#" data-act="goto" data-f="' + esc(k.f || k) + '">' + errs[k] + '</a></li>'; }).join('') + '</ul></div>';
}
function failText(code, kind) {
  var pre = kind === 'reply' ? 'replyFail' : 'fail';
  if (code === 'offline') return t(pre + 'Offline');
  if (code === 'invalid') return t(pre + 'Invalid');
  if (kind !== 'reply' && (code === 'origin' || code === 'notfound' || code === 'method' || code === 'json')) return t('failBlocked');
  return t(pre + 'Server');
}
function pageError(title, text, extra) {
  return '<main id="main" tabindex="-1" class="wrap page errpage"><p class="eyebrow">' + title + '</p><h1>' + title + '</h1><p class="muted" style="max-width:56ch">' + text + '</p>' +
    '<div class="hero-btns"><a class="btn" href="#/">' + t('backHome') + '</a><a class="btn-o" href="#/c/all">' + t('collection') + '</a>' + (extra || '') + '</div></main>';
}
function page404() { return pageError(t('e404T'), t('e404P')); }

/* ---------- contact sheet ---------- */
function sheetMessage() {
  var sh = S.sheet; if (!sh) return '';
  if (sh.ids.length === 0) return t('msgGen');
  if (sh.ids.length === 1) return T[lang].msgOne(itemLabel(byId(sh.ids[0])));
  return t('msgMany') + '\n\n' + sh.ids.map(function (id) { return '- ' + itemLabel(byId(id)); }).join('\n');
}
function sheetHtml(still) {
  if (!S.sheet) return '';
  var m = sheetMessage(), c = CONFIG, opts = '';
  if (c.instagram) opts += '<a class="opt dark" href="' + igUrl() + '" target="_blank" rel="noopener" data-act="copy-keep">' + ico('message', 22, 1.4) + t('viaIg') + '</a>';
  if (c.phone) opts += '<a class="opt" href="sms:' + esc(c.phone) + '?&body=' + encodeURIComponent(m) + '">' + ico('phone', 22, 1.4) + t('viaSms') + '</a>';
  if (c.email) opts += '<a class="opt" href="mailto:' + esc(c.email) + '?subject=' + encodeURIComponent('MtlMaison') + '&body=' + encodeURIComponent(m) + '">' + ico('mail', 22, 1.4) + t('viaMail') + '</a>';
  opts += '<button class="opt" data-act="copy-msg" style="background:transparent;text-align:left">' + ico(S.copied ? 'check' : 'message', 22, 1.4) + (S.copied ? t('copied') : t('copyMsg')) + '</button>';
  var title = S.sheet.ids.length === 1 ? t('contactT') + ' ' + esc(byId(S.sheet.ids[0]).name) : S.sheet.ids.length ? t('askAllFav') : t('tellUs');
  return '<div class="overlay' + (still ? ' still' : '') + '" data-act="sheet-bg"><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-t"><div class="sheet-head"><h2 id="sheet-t">' + title + '</h2><button class="icon-btn" data-act="sheet-close" aria-label="' + t('close') + '" id="sheet-x">' + ico('close', 24) + '</button></div>' +
    '<p class="muted" style="margin:0">' + t('contactP') + '</p><p class="msg" style="white-space:pre-wrap">' + esc(m) + '</p>' + opts + (c.instagram ? '<p class="note" style="font-size:13px">' + t('igHelp') + '</p>' : '') + '</div></div>';
}
function copyText(txt, done) {
  function fallback() { var ta = document.createElement('textarea'); ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} document.body.removeChild(ta); done(); }
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, fallback); else fallback();
}

/* ---------- render ---------- */
var appEl = document.getElementById('app');
var IO = null;
var REVEAL = '.card,.tile,.step,.why,.looking,.empty,.visit-in>*,h2.title,.cat-head,.hero-text>*,.hero-art,.crumbs,.gallery,.info>*,.prose>*,.row-head,.book form,.sizes,.related';
function titleFor(r) {
  var base = 'MtlMaison';
  if (r.n === 'item' && byId(r.id)) return byId(r.id).brand + ' ' + byId(r.id).name + ' · ' + base;
  if (r.n === 'cat') return (r.cat === 'all' ? t('all') : r.cat === 'new' ? t('new') : t(r.sub || r.cat)) + ' · ' + base;
  if (r.n === 'favourites') return t('favourites') + ' · ' + base;
  if (r.n === 'search') return t('search') + ' · ' + base;
  if (r.n === 'book') return t('bookVisit') + ' · ' + base;
  if (r.n === 'privacy') return t('privT') + ' · ' + base;
  if (r.n === 'cart') return t('cartT') + ' · ' + base;
  if (r.n === 'how') return t('howNav') + ' · ' + base;
  if (r.n === 'reply') return t('replyT') + ' · ' + base;
  return base + ' · ' + t('heroT').replace(/\.$/, '') + ' · Montréal';
}
function decorate(keep) {
  if (IO) { IO.disconnect(); IO = null; }
  var els = appEl.querySelectorAll(REVEAL);
  if (!keep && 'IntersectionObserver' in window) {
    IO = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); IO.unobserve(e.target); } }); }, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' });
  }
  for (var i = 0; i < els.length; i++) {
    var el = els[i], idx = Array.prototype.indexOf.call(el.parentNode.children, el);
    el.style.setProperty('--d', Math.min(idx, 7) * 70 + 'ms');
    el.classList.add('rv');
    if (IO) IO.observe(el); else el.classList.add('in');
  }
}
function onScroll() {
  var h = document.querySelector('header.site'); if (h) h.classList.toggle('scrolled', window.scrollY > 10);
  var f = document.querySelector('.fab'); if (f) f.classList.toggle('show', window.scrollY > 500);
}
function renderFatal() {
  try { appEl.innerHTML = '<div class="wrap" style="padding-top:48px"><a class="brand-fallback serif" href="#/" style="font-size:28px;text-decoration:none;color:inherit">MtlMaison</a></div>' + pageError(t('errorT'), t('errorP')).replace('<a class="btn" href="#/">' + t('backHome') + '</a>', '<button class="btn" type="button" onclick="location.reload()">' + t('reload') + '</button>'); } catch (e2) { appEl.textContent = 'MtlMaison: something went wrong. Please reload the page.'; }
}
function render(keepScroll) {
  try { renderMain(keepScroll); } catch (err) { if (window.console) console.error(err); renderFatal(); }
}
function renderMain(keepScroll) {
  var r = route(), y = window.scrollY;
  var animMenu = S.menuAnim, animSheet = S.sheetAnim; S.menuAnim = false; S.sheetAnim = false;
  var body = { account: pageAccount, admin: pageAdmin, create: function (r) { return pCreate(r.claim); }, reset: function (r) { return pReset(r.token); }, home: pageHome, cat: pageCat, item: pageItem, favourites: pageFavs, search: pageSearch, book: pageBook, privacy: pagePrivacy, cart: pageCart, how: pageHow, reply: pageReply }[r.n];
  appEl.innerHTML = header(r) + (body ? body(r) : page404()) + footer() + mobileMenu(!animMenu) + sheetHtml(!animSheet) +
    ((S.menu || S.sheet) ? '' : '<button class="fab" data-act="ask-general" aria-label="' + t('contactUs') + '">' + ico('message', 26, 1.5) + '</button>');
  document.documentElement.lang = lang;
  document.title = titleFor(r);
  document.body.style.overflow = (S.menu || S.sheet || (S.lb !== null && r.n === 'item')) ? 'hidden' : '';
  var main = document.getElementById('main'); if (main && !keepScroll) main.classList.add('enter');
  decorate(keepScroll);
  if (S.popId) { var hs = appEl.querySelectorAll('[data-act="fav"][data-id="' + S.popId + '"]'); for (var i = 0; i < hs.length; i++) hs[i].classList.add('beat'); S.popId = null; }
  if (S.popCart) { var cs = appEl.querySelectorAll('[data-act="cart"][data-id="' + S.popCart + '"]'); for (var q = 0; q < cs.length; q++) cs[q].classList.add('added'); S.popCart = null; }
  if (S.bump) { var bs = appEl.querySelectorAll('.badge'); for (var k = 0; k < bs.length; k++) bs[k].classList.add('bump'); S.bump = false; }
  if (keepScroll) window.scrollTo(0, y);
  if (animSheet) { var x = document.getElementById('sheet-x'); if (x) x.focus(); }
  armInit();
  onScroll();
}
function go() { S.sent = null; S.fail = false; S.cartErr = {}; S.reply = { ref: '', choice: '', email: '', msg: '', err: {}, done: '', sending: false, fail: false }; S.mega = false; S.menu = false; S.photo = 0; S.lb = null; S.size = ''; S.lvl = 0; if (route().n !== 'book') S.booked = null; render(false); window.scrollTo(0, 0); }
function closeMenu() {
  var m = document.querySelector('.menu');
  if (!m) { S.menu = false; render(true); return; }
  m.classList.remove('still'); m.classList.add('closing');
  setTimeout(function () { S.menu = false; render(true); }, 300);
}
function openSheet(ids) { S.sheet = { ids: ids }; S.copied = false; S.sheetAnim = true; render(true); }

/* ---------- events ---------- */
function validate() {
  var f = S.form, e = {};
  if (!f.name.trim()) e.name = t('errName');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = t('errEmail');
  if (!f.date) e.date = t('errDate');
  if (!f.time) e.time = t('errTime');
  return e;
}
function bookingText() {
  var f = S.form, fr = lang === 'fr';
  return (fr ? 'Demande de visite · MtlMaison' : 'Visit request · MtlMaison') + '\n\n' +
    (fr ? 'Nom : ' : 'Name: ') + f.name.trim() + '\n' + (fr ? 'Courriel : ' : 'Email: ') + f.email.trim() + '\n' + (f.phone.trim() ? (fr ? 'Téléphone : ' : 'Phone: ') + f.phone.trim() + '\n' : '') +
    (fr ? 'Date souhaitée : ' : 'Preferred date: ') + f.date + '\n' + (fr ? 'Heure souhaitée : ' : 'Preferred time: ') + f.time + '\n' + (f.note.trim() ? '\n' + f.note.trim() + '\n' : '') +
    (favs.length ? '\n' + (fr ? 'Pièces qui m’intéressent :' : 'Pieces I am interested in:') + '\n' + favs.map(byId).filter(Boolean).map(function (i) { return '- ' + itemLabel(i); }).join('\n') + '\n' : '');
}
function ripple(ev) {
  var rp = ev.target.closest && ev.target.closest('.btn,.btn-o,.btn-l,.btn-ol,.opt,.chip,.ask,.subchip');
  if (!rp) return;
  var b = rp.getBoundingClientRect(), s = document.createElement('span'), d = Math.max(b.width, b.height) * 2;
  s.className = 'rip';
  s.style.cssText = 'width:' + d + 'px;height:' + d + 'px;left:' + (ev.clientX - b.left - d / 2) + 'px;top:' + (ev.clientY - b.top - d / 2) + 'px';
  rp.appendChild(s);
  setTimeout(function () { if (s.parentNode) s.parentNode.removeChild(s); }, 650);
}
function playFx(ev) {
  var fx = ev.target.closest && ev.target.closest('.fx,.catnav a');
  if (!fx) return;
  fx.classList.remove('pop'); void fx.offsetWidth; fx.classList.add('pop');
  setTimeout(function () { fx.classList.remove('pop'); }, 900);
}
document.addEventListener('click', function (ev) {
  var sk = ev.target.closest && ev.target.closest('a.skip');
  if (sk) { ev.preventDefault(); var m = document.getElementById('main'); if (m) m.focus(); return; }
  ripple(ev); playFx(ev);
  var el = ev.target.closest && ev.target.closest('[data-act]');
  if (!el || el.tagName === 'SELECT' || el.tagName === 'INPUT' || el.tagName === 'FORM') return;
  var a = el.getAttribute('data-act'), id = el.getAttribute('data-id');
  if (a === 'sheet-bg') { if (ev.target !== el) return; S.sheet = null; S.copied = false; render(true); return; }
  if (a === 'goto') { ev.preventDefault(); var gf = el.getAttribute('data-f'); var ge = document.getElementById('c-' + gf) || document.getElementById('f-' + gf) || document.getElementById('r-' + gf) || document.querySelector('.mopt'); if (ge) { ge.scrollIntoView({ block: 'center' }); ge.focus({ preventScroll: true }); } return; }
  if (a === 'copy-keep') return;
  if (el.tagName !== 'A') ev.preventDefault();
  if (a === 'fav') { toggleFav(id); S.popId = id; S.bump = true; render(true); }
  else if (a === 'cart') { toggleCart(id); S.popCart = isInCart(id) ? id : null; S.bump = true; render(true); }
  else if (a === 'cart-remove') { toggleCart(id); render(true); }
  else if (a === 'cart-all') { favs.forEach(function (f) { if (byId(f) && !isInCart(f)) cart.push(f); }); saveCart(); S.bump = true; render(true); }
  else if (a === 'method') { S.C.method = el.getAttribute('data-m'); S.cartErr.method = ''; render(true); }
  else if (a === 'cart-mail') { location.href = 'mailto:' + CONFIG.email + '?subject=' + encodeURIComponent('MtlMaison') + '&body=' + encodeURIComponent(cartText()); }
  else if (a === 'how-step') { S.how.step = +el.getAttribute('data-s'); render(true); }
  else if (a === 'how-go') { S.how.step = Math.max(0, Math.min(3, S.how.step + (+el.getAttribute('data-d')))); render(true); }
  else if (a === 'how-method') { S.how.method = el.getAttribute('data-m'); render(true); }
  else if (a === 'how-branch') { S.how.branch = el.getAttribute('data-b'); render(true); }
  else if (a === 'reply-choice') { S.reply.choice = el.getAttribute('data-c'); S.reply.err = {}; render(true); }
  else if (a === 'ask') openSheet([id]);
  else if (a === 'ask-favs') openSheet(favs.filter(byId));
  else if (a === 'ask-general') openSheet([]);
  else if (a === 'sheet-close') { S.sheet = null; S.copied = false; render(true); }
  else if (a === 'copy-msg') { copyText(sheetMessage(), function () { S.copied = true; render(true); }); }
  else if (a === 'copy-booking') { copyText(S.booked.body, function () { S.copied = true; render(true); }); }
  else if (a === 'lang') { lang = lang === 'fr' ? 'en' : 'fr'; store('mm_lang', lang); render(true); }
  else if (a === 'menu') { el.classList.add('x'); setTimeout(function () { S.menu = true; S.menuAnim = true; render(true); }, 230); }
  else if (a === 'menu-close') closeMenu();
  else if (a === 'menu-acc') { var w = el.closest('.menu-acc'); S.menuAcc = !w.classList.contains('open'); w.classList.toggle('open', S.menuAcc); el.setAttribute('aria-expanded', S.menuAcc); }
  else if (a === 'mega') { S.mega = !S.mega; render(true); }
  else if (a === 'size') { S.size = el.getAttribute('data-size'); render(true); }
  else if (a === 'lvl') { S.lvl = +el.getAttribute('data-n') || 0; render(true); }
  else if (a === 'f-open') { S.fOpen = true; S.fAnim = true; render(true); S.fAnim = false; var fb = document.querySelector('.fp-x'); if (fb) fb.focus(); }
  else if (a === 'f-close') { var w = document.querySelector('.fp-wrap'); if (w) { w.classList.add('out'); setTimeout(function () { S.fOpen = false; render(true); var ob = document.querySelector('.fbtn'); if (ob) ob.focus(); }, 260); } }
  else if (a === 'f-moreb') { S.fMoreB = !S.fMoreB; var bd0 = document.querySelector('.fp-body'), sc0 = bd0 ? bd0.scrollTop : 0; render(true); var nb0 = document.querySelector('.fp-body'); if (nb0) nb0.scrollTop = sc0; }
  else if (a === 'f-t' || a === 'f-clear' || a === 'f-sort') {
    var k = el.getAttribute('data-k'), v = el.getAttribute('data-v');
    if (a === 'f-clear') S.f = fEmpty(); else if (a === 'f-sort') S.sort = v; else { var arr = S.f[k], ix = arr.indexOf(v); if (ix > -1) arr.splice(ix, 1); else arr.push(v); }
    var bd = document.querySelector('.fp-body'), sc = bd ? bd.scrollTop : 0; render(true); var nb = document.querySelector('.fp-body'); if (nb) nb.scrollTop = sc;
  }
  else if (a === 'favcat') { S.favCat = el.getAttribute('data-c'); render(true); }
  else if (a === 'photo') { S.photo = +el.getAttribute('data-i'); render(true); }
  else if (a === 'lb') { S.lb = +el.getAttribute('data-i'); document.body.style.overflow = 'hidden'; render(true); var lx = document.querySelector('.lb-x'); if (lx) lx.focus(); }
  else if (a === 'lb-close') { S.lb = null; render(true); }
  else if (a === 'lb-step') { var lit = byId(route().id), ln = lit && lit.photos ? lit.photos.length : 0; if (ln) { S.lb = (S.lb + (+el.getAttribute('data-d')) + ln) % ln; render(true); } }
  else if (a === 'time') { S.form.time = el.getAttribute('data-t'); render(true); }
});
document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && S.fOpen) { var x = document.querySelector('.fp-x'); if (x) x.click(); } });
document.addEventListener('change', function (ev) { if (ev.target.getAttribute && ev.target.getAttribute('data-act') === 'sort') { S.sort = ev.target.value; render(true); } });
document.addEventListener('input', function (ev) {
  var tg = ev.target;
  if (tg.id === 'q') { S.q = tg.value; var r = document.getElementById('results'); if (r) r.innerHTML = searchResults(); }
  else if (tg.id && tg.id.indexOf('f-') === 0) S.form[tg.id.slice(2)] = tg.value;
  else if (tg.id && tg.id.indexOf('c-') === 0) { var k = tg.id.slice(2); S.C[k] = tg.value; if (S.cartErr[k]) { S.cartErr[k] = ''; var ae = document.getElementById('ce-' + k); if (ae) ae.remove(); tg.removeAttribute('aria-invalid'); } }
  else if (tg.id && tg.id.indexOf('r-') === 0) S.reply[tg.id.slice(2)] = tg.value;
});
function postJSON(url, data) {
  function bad(code, j) { var e = new Error('fail'); e.code = code; e.fields = (j && j.fields) || []; return e; }
  return fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }).then(function (r) {
    return r.json().then(function (j) { if (!r.ok || !j.ok) throw bad((j && j.error) || ('http' + r.status), j); return j; }, function () { throw bad('http' + r.status); });
  }, function () { throw bad('offline'); });
}
function focusFirstError() { var e = document.getElementById('errsum') || document.querySelector('[aria-invalid="true"]'); if (e) { if (e.scrollIntoView) e.scrollIntoView({ block: 'center' }); if (e.focus) e.focus({ preventScroll: true }); } }
function submitCart() {
  var C = S.C, e = {};
  if (!cartItems().length) e.cart = t('errCart');
  if (!C.method) e.method = t('errMethod');
  if (C.method === 'delivery' && !C.place.trim()) e.place = t('errPlace');
  if (!C.name.trim()) e.name = t('errName');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(C.email.trim())) e.email = t('errEmail');
  S.cartErr = e; S.fail = false;
  if (Object.keys(e).length) { render(true); focusFirstError(); return; }
  S.sending = true; render(true);
  var email = C.email.trim();
  postJSON('/api/request', { lang: lang, name: C.name.trim(), email: email, phone: C.phone.trim(), method: C.method, place: C.place.trim(), note: C.note.trim(), website: C.website || '', items: cartItems().map(function (i) { return { id: i.id, label: itemLabel(i), special: isOut(i) }; }) })
    .then(function (j) { S.sending = false; S.sent = { ref: j.ref, email: email, mailed: !!j.mailed, claim: j.claim || '', hasAccount: !!j.hasAccount }; A.claimSignin = !!j.taken; A.loaded = false; cart = []; saveCart(); S.bump = false; render(false); window.scrollTo(0, 0); })
    .catch(function (er) {
      S.sending = false; S.failCode = er && er.code; S.fail = true;
      if (er && er.code === 'invalid' && er.fields && er.fields.length) {
        var map = { cart: 'errCart', method: 'errMethod', place: 'errPlace', name: 'errName', email: 'errEmail' }, ce = {};
        er.fields.forEach(function (k) { if (map[k]) ce[k] = t(map[k]); });
        if (Object.keys(ce).length) { S.cartErr = ce; S.fail = false; }
      }
      render(true); focusFirstError();
    });
}
function submitReply() {
  var R = S.reply, e = {};
  if (!R.choice) e.choice = t('errReplyChoice');
  if (!R.ref.trim()) e.ref = t('errRef');
  if (R.choice === 'change' && !R.msg.trim()) e.msg = t('errMsg');
  if (R.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(R.email.trim())) e.email = t('errEmail');
  R.err = e; R.fail = false;
  if (Object.keys(e).length) { render(true); focusFirstError(); return; }
  R.sending = true; render(true);
  postJSON('/api/reply', { lang: lang, ref: R.ref.trim().toUpperCase(), type: R.choice, message: R.msg.trim(), email: R.email.trim(), website: R.website || '' })
    .then(function () { R.sending = false; R.done = R.choice; render(false); window.scrollTo(0, 0); })
    .catch(function (er) { R.sending = false; R.failCode = er && er.code; R.fail = true; render(true); focusFirstError(); });
}
document.addEventListener('submit', function (ev) {
  var f = ev.target, act = f.getAttribute('data-act');
  if (act === 'cart-send') { ev.preventDefault(); submitCart(); return; }
  if (act === 'reply-send') { ev.preventDefault(); submitReply(); return; }
  if (act !== 'book') return;
  ev.preventDefault();
  S.errors = validate();
  var keys = Object.keys(S.errors);
  if (keys.length) { render(true); focusFirstError(); return; }
  var body = bookingText();
  S.booked = { body: body }; S.copied = false; render(false); window.scrollTo(0, 0);
  if (CONFIG.email) location.href = 'mailto:' + CONFIG.email + '?subject=' + encodeURIComponent(lang === 'fr' ? 'Demande de visite · MtlMaison' : 'Visit request · MtlMaison') + '&body=' + encodeURIComponent(body);
});
document.addEventListener('keydown', function (ev) {
  if (S.lb !== null && (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft')) { var kit = byId(route().id), kn = kit && kit.photos ? kit.photos.length : 0; if (kn) { S.lb = (S.lb + (ev.key === 'ArrowRight' ? 1 : -1) + kn) % kn; render(true); } return; }
  if (ev.key === 'Escape' && S.lb !== null) { S.lb = null; render(true); return; }
  if (ev.key === 'Escape') { if (S.sheet) { S.sheet = null; S.copied = false; render(true); } else if (S.menu) closeMenu(); else if (S.mega) { S.mega = false; render(true); } }
});
document.addEventListener('mousemove', function (ev) {
  var tm = document.querySelector('.tagmark'); if (!tm) return;
  var a = ev.target.closest && ev.target.closest('.hero-art');
  if (a) { var b = a.getBoundingClientRect(), x = (ev.clientX - b.left) / b.width - 0.5, yy = (ev.clientY - b.top) / b.height - 0.5; tm.style.transform = 'perspective(700px) rotateY(' + (x * 20) + 'deg) rotateX(' + (-yy * 20) + 'deg)'; }
  else tm.style.transform = '';
});
document.addEventListener('click', function (ev) {
  var art = ev.target.closest && ev.target.closest('.hero-art'); if (!art) return;
  var sw = art.querySelector('.tagsway'); if (!sw || sw.classList.contains('flick')) return;
  sw.classList.add('flick'); sw.addEventListener('animationend', function done(e) { if (e.target !== sw) return; sw.classList.remove('flick'); sw.removeEventListener('animationend', done); });
});
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('hashchange', go);
window.addEventListener('storage', function () { try { favs = JSON.parse(store('mm_favs') || '[]'); } catch (e) {} render(true); });
render(false);
})();
