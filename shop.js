/* ============================================================
   I'm Flying! - BOUTIQUE / SHOP
   Pour ouvrir la vente d'un article : mets son lien d'achat dans
   "buy" (ex. une page Shopify, Printful, Etsy, Stripe Payment Link).
   Le bouton devient alors orange "Acheter" et ouvre ce lien.
   Pour changer une image : mets le fichier dans img/ et son nom dans "img".
   Pour enlever un article : efface son bloc { ... }.
   ============================================================ */
var SHOP = {
  currency: "$",            // signe affiché après le prix
  open: false,              // true quand la boutique est ouverte
  items: [
    { id: "tshirt",   en: "T-shirt",      fr: "T-shirt",             price: 29, img: "img/merch_tshirt.webp",   buy: "" },
    { id: "hoodie",   en: "Hoodie",       fr: "Kangourou",           price: 55, img: "img/merch_hoodie.webp",   buy: "" },
    { id: "cap",      en: "Pilot cap",    fr: "Casquette de pilote", price: 25, img: "img/merch_cap.webp",      buy: "" },
    { id: "mug",      en: "Mug",          fr: "Tasse",               price: 18, img: "img/merch_mug.webp",      buy: "" },
    { id: "stickers", en: "Sticker pack", fr: "Autocollants",        price: 6,  img: "img/merch_stickers.webp", buy: "" }
  ]
};

(function () {
  var box = document.getElementById("merch");
  if (!box) return;
  var html = "";
  SHOP.items.forEach(function (it) {
    if (!it.img) return;                                // pas d'image = pas affiché
    var pic = '<img class="photo" src="' + it.img + '" alt="' + it.en + '" loading="lazy">';
    var on = !!it.buy;
    html += '<div class="item">' +
      '<div class="mock">' + (on ? "" : '<span class="soon"><span class="en">SOON</span><span class="fr">BIENTÔT</span></span>') + pic + '</div>' +
      '<h3><span class="en">' + it.en + '</span><span class="fr">' + it.fr + '</span></h3>' +
      '<div class="price">' + it.price + ' ' + SHOP.currency + '</div>' +
      (on
        ? '<a class="btn sm" href="' + it.buy + '" target="_blank" rel="noopener"><span class="en">Buy</span><span class="fr">Acheter</span></a>'
        : '<span class="btn grey sm"><span class="en">Coming soon</span><span class="fr">Bientôt</span></span>') +
      '</div>';
  });
  box.innerHTML = html;
  if (SHOP.open) { var n = document.getElementById("shopnote"); if (n) n.style.display = "none"; }
})();
