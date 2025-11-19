const script = document.createElement('script');
script.type = 'application/ld+json';
script.text = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  "name": "Moorabbin Coffee House",
  "image": "https://moorabbincoffeehouse.com/images/hero.webp",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "488 South Road",
    "addressLocality": "Moorabbin",
    "addressRegion": "VIC",
    "postalCode": "3189",
    "addressCountry": "AU"
  },
  "telephone": "+61 407 889 208",
  "email": "michaelbmclatchie98@gmail.com",
  "url": "https://moorabbincoffeehouse.com/",
  "openingHours": [
    "Mo-Fr 07:00-16:00",
    "Sa-Su 08:00-15:00"
  ],
  "sameAs": [
    "https://www.instagram.com/moorabbincoffee/",
    "https://x.com/MoorabbinCoffee"
  ]
});
document.head.appendChild(script);
