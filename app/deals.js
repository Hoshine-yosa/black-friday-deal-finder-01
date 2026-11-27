// DealHunt data: 24 Black Friday + Cyber Monday deals, each price read on
// 2026-11-27 from the store's own Black Friday page, its press release, or a
// deals source that names the store. "src" names that source on every deal.
// Sale and usual prices are the store's own figures; the discount is computed
// from them, never typed in, so the numbers on the site always add up.
export const CHECKED = 'Nov 27, 2026';
export const CYBER_MONDAY = 'Nov 30, 2026';

// n: product · s: store · c: category · sale/was: USD · url: store link
// src: where the price was read · note: extra evidence for the verdict
export const DEALS = [
  { n: 'TCL 65" S4CF 4K Fire TV (2026)', s: 'Best Buy', c: 'TV', sale: 229.99, was: 469.99, url: 'https://www.bestbuy.com/site/-/6687112.p?skuId=6687112', src: 'Best Buy Black Friday release', note: 'Best Buy doorbuster, $240 stated saving' },
  { n: 'Sony WH-1000XM5 noise-cancelling headphones', s: 'Best Buy', c: 'Audio', sale: 169, was: 398, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5', src: 'Best Buy Black Friday release', note: '$229 stated saving' },
  { n: 'HP OmniBook 5 14" 2K OLED touchscreen laptop', s: 'Best Buy', c: 'Laptops', sale: 449.99, was: 799.99, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+OLED', src: 'Best Buy Black Friday release', note: '$350 stated saving' },
  { n: 'Apple MacBook Air 13" (M5, 16GB/512GB)', s: 'Best Buy', c: 'Laptops', sale: 1049, was: 1299, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=MacBook+Air+M5+13', src: 'Best Buy Black Friday release', note: '$250 stated saving' },
  { n: 'Shark PowerDetect Speed cordless stick vacuum (IA1121)', s: 'Best Buy', c: 'Home', sale: 199.99, was: 499.99, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Shark+PowerDetect+Speed', src: 'Best Buy Black Friday release', note: '$300 stated saving' },
  { n: 'Google Home Speaker', s: 'Best Buy', c: 'Smart Home', sale: 79.99, was: 100, url: 'https://www.bestbuy.com/site/searchpage.jsp?st=Google+Home+Speaker', src: '9to5Google, Nov 12', note: 'Lowest price ever for this speaker' },
  { n: 'Beats Studio Pro wireless headphones', s: 'Walmart', c: 'Audio', sale: 99, was: 299, url: 'https://www.walmart.com/search?q=Beats+Studio+Pro', src: 'Walmart Black Friday Top 100', note: '$200 off, in Walmart\u2019s own top-100 list' },
  { n: 'Hisense 65" H5R1 4K Roku TV (2026)', s: 'Walmart', c: 'TV', sale: 228, was: 398, url: 'https://www.walmart.com/search?q=Hisense+65+H5R1+Roku+TV', src: 'Walmart Black Friday Top 100', note: '$170 off' },
  { n: 'Nintendo Switch 2 + Mario Kart World bundle', s: 'Walmart', c: 'Gaming', sale: 499, was: 549.99, url: 'https://www.walmart.com/search?q=Nintendo+Switch+2+Mario+Kart+World+bundle', src: 'Walmart Black Friday Top 100', note: 'First discount on the bundle (Nintendo)' },
  { n: 'Sony PS5 DualSense wireless controller, Midnight Black', s: 'Walmart', c: 'Gaming', sale: 54, was: 74.99, url: 'https://www.walmart.com/search?q=PS5+DualSense+wireless+controller', src: 'Walmart Black Friday Top 100', note: '' },
  { n: 'Ninja SLUSHi 96-oz frozen drink machine', s: 'Walmart', c: 'Kitchen', sale: 169, was: 319, url: 'https://www.walmart.com/search?q=Ninja+SLUSHi+frozen+drink+machine', src: 'Walmart Black Friday Top 100', note: '$150 off' },
  { n: 'Keurig K-Express Essentials single-serve coffee maker', s: 'Walmart', c: 'Kitchen', sale: 35, was: 68.99, url: 'https://www.walmart.com/search?q=Keurig+K-Express+Essentials', src: 'Walmart Black Friday Top 100', note: 'Cheapest Keurig in the sale' },
  { n: 'Apple Watch Series 12 GPS, 42mm', s: 'Walmart', c: 'Wearables', sale: 299, was: 399, url: 'https://www.walmart.com/search?q=Apple+Watch+Series+12+GPS+42mm', src: 'Walmart Black Friday Top 100', note: '$100 off' },
  { n: 'Xbox Wireless Controller, Carbon Black', s: 'Walmart', c: 'Gaming', sale: 49, was: 64, url: 'https://www.walmart.com/search?q=Xbox+Wireless+Controller+Carbon+Black', src: 'Walmart Black Friday Top 100', note: '' },
  { n: 'Apple AirTag (2nd generation), 1-pack', s: 'Walmart', c: 'Accessories', sale: 18, was: 28, url: 'https://www.walmart.com/search?q=Apple+AirTag+2nd+generation', src: 'Walmart Black Friday Top 100', note: '' },
  { n: 'Amazon Echo Spot smart alarm clock', s: 'Amazon', c: 'Smart Home', sale: 44, was: 109, url: 'https://www.amazon.com/s?k=Echo+Spot', src: "Tom's Guide", note: 'Amazon device, 60% off list' },
  { n: 'Amazon Fire TV Stick 4K Plus', s: 'Amazon', c: 'Streaming', sale: 29, was: 69, url: 'https://www.amazon.com/s?k=Fire+TV+Stick+4K+Plus', src: "Tom's Guide", note: '' },
  { n: 'Amazon Kindle Colorsoft e-reader', s: 'Amazon', c: 'E-readers', sale: 169, was: 289, url: 'https://www.amazon.com/s?k=Kindle+Colorsoft', src: "Tom's Guide", note: '' },
  { n: 'Bose QuietComfort wireless headphones', s: 'Amazon', c: 'Audio', sale: 169, was: 359, url: 'https://www.amazon.com/s?k=Bose+QuietComfort+headphones', src: '9to5Toys', note: 'More than half price' },
  { n: 'Samsung 9100 Pro 2TB NVMe SSD', s: 'Amazon', c: 'Storage', sale: 349.99, was: 679.97, url: 'https://www.amazon.com/s?k=Samsung+9100+Pro+2TB', src: 'Benzinga / TradingView roundup', note: '$330 off' },
  { n: 'LEGO Pok\u00e9mon Iconic Trainer Moments Pok\u00e9 Ball (2,386 pcs)', s: 'Amazon', c: 'Toys', sale: 225, was: 300, url: 'https://www.amazon.com/s?k=LEGO+Pokemon+Poke+Ball', src: '9to5Toys, Nov 20', note: '25% off a brand-new LEGO Pok\u00e9mon set' },
  { n: 'Ninja Kitchen System with BlendSense', s: 'Amazon', c: 'Kitchen', sale: 179, was: 249, url: 'https://www.amazon.com/s?k=Ninja+Kitchen+System+BlendSense', src: '9to5Toys', note: '' },
  { n: 'Apple AirPods Pro 3', s: 'Target', c: 'Audio', sale: 149.99, was: 249.99, url: 'https://www.target.com/s?searchTerm=AirPods+Pro+3', src: 'Target Black Friday sale', note: 'Lowest price ever (9to5Toys)' },
  { n: 'Beats Solo 4 on-ear headphones', s: 'Target', c: 'Audio', sale: 79.99, was: 199.99, url: 'https://www.target.com/s?searchTerm=Beats+Solo+4', src: 'Target Black Friday sale', note: '60% off' },
  { n: 'Gigabyte Z890 Aorus Master motherboard', s: 'Newegg', c: 'PC Parts', sale: 289.99, was: 499.99, url: 'https://www.newegg.com/p/pl?d=Gigabyte+Z890+Aorus+Master', src: 'Benzinga / TradingView roundup', note: '$210 off a flagship board' },
];
