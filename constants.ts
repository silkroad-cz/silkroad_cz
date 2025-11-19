
import { Product, CategoryDef, StaticPage } from './types';

export const APP_NAME = "SILKROAD.CZ";
export const ADMIN_PASSWORD = "admin";

export const UTM_PARAMS = "?utm_source=silkroad.cz&utm_medium=referral&utm_campaign=product_listing";

export const CATEGORIES: CategoryDef[] = [
  {
    id: 'all',
    label: 'Vše',
    iconPath: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z'
  },
  {
    id: 'audio',
    label: 'Audio',
    iconPath: 'M12 18.75a6 6 0 0 0 6-6c0-5.963-4.033-9.638-5.358-10.604a.75.75 0 0 0-.928.088c-.674.615-1.42 1.556-2.014 2.766H6.75c-1.796 0-3.25 1.455-3.25 3.25v3c0 1.795 1.454 3.25 3.25 3.25h1.458c.447 1.93 1.807 3.524 3.792 4.25z'
  },
  {
    id: 'lighting',
    label: 'Svítidla',
    iconPath: 'M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM7.758 17.303a.75.75 0 00-1.061-1.06l-1.591 1.59a.75.75 0 001.06 1.061l1.591-1.59zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM6.697 7.757a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 00-1.061 1.06l1.59 1.591z'
  },
  {
    id: 'furniture',
    label: 'Nábytek',
    iconPath: 'M20 20.25v-3.562A2.25 2.25 0 0018.75 15H5.25A2.25 2.25 0 003 17.25v2H1.5a.75.75 0 010-1.5h1.5v-2A3.75 3.75 0 016.75 12h.044A6.72 6.72 0 016 9.75v-2.5A2.25 2.25 0 018.25 5h7.5A2.25 2.25 0 0118 7.25v2.5c0 .83-.337 1.583-.88 2.145.047.035.096.068.145.105h.485A3.75 3.75 0 0121.5 15.75v2h1.5a.75.75 0 010 1.5h-2.25z'
  },
  {
    id: 'tech',
    label: 'Tech',
    iconPath: 'M10.5 1.875a1.125 1.125 0 012.25 0v8.219c.517.162 1.02.382 1.5.659V3.375a1.125 1.125 0 012.25 0v10.937a4.505 4.505 0 00-3.25 2.373 8.963 8.963 0 014-4.472V7.875a1.125 1.125 0 012.25 0v8.25c0 5.053-4.108 9.15-9.178 9.15-4.97 0-8.928-3.883-9.148-8.678a4.5 4.5 0 01-3.648-2.338 9.014 9.014 0 013.836-4.407V4.5a1.125 1.125 0 012.25 0v6.168c.475-.27.973-.49 1.485-.651V1.875z'
  },
  {
    id: 'home',
    label: 'Domov',
    iconPath: 'M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25'
  },
  {
    id: 'art',
    label: 'Art',
    iconPath: 'M15.25 6a3 3 0 11-6 0 3 3 0 016 0zm5.25 14.25a3 3 0 11-6 0 3 3 0 016 0zm-15 0a3 3 0 11-6 0 3 3 0 016 0zm3.542-8.042a3 3 0 10-4.242-4.242 3 3 0 004.242 4.242zm7.729 7.729a3 3 0 10-4.242-4.242 3 3 0 004.242 4.242z'
  },
  {
    id: 'watches',
    label: 'Hodinky',
    iconPath: 'M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z'
  },
  {
    id: 'auto',
    label: 'Auto',
    iconPath: 'M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12'
  },
  {
    id: 'books',
    label: 'Knihy',
    iconPath: 'M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25'
  },
  {
    id: 'lifestyle',
    label: 'Lifestyle',
    iconPath: 'M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z'
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    title: 'OP-1 Field',
    description: 'Evoluce přenosného syntezátoru. Hlasitější, tenčí a stokrát lepší. Hliníkové tělo s displejem s vysokým rozlišením.',
    price: '1999',
    currency: 'EUR',
    imageUrl: 'https://images.unsplash.com/photo-1622643048696-6854d16a9b54?q=80&w=1000&auto=format&fit=crop',
    affiliateLink: 'https://teenage.engineering/store/op-1-field',
    tags: ['Audio', 'Portable', 'Design'],
    category: 'audio',
    createdAt: 1715000000000,
  },
  {
    id: '2',
    title: 'Braun LE03',
    description: 'Kompaktní chytrý reproduktor. Poskytuje pohlcující zvuk a široký dynamický rozsah. Nadčasová estetika Dietera Ramse.',
    price: '349',
    currency: 'EUR',
    imageUrl: 'https://images.unsplash.com/photo-1543512214-318c77a072d4?q=80&w=1000&auto=format&fit=crop',
    affiliateLink: 'https://braun-audio.com',
    tags: ['Audio', 'Home', 'Minimalism'],
    category: 'audio',
    createdAt: 1715000000001,
  },
  {
    id: '3',
    title: 'Anglepoise 1227',
    description: 'Originální lampa s vyváženým ramenem. Ikonický britský design, který určuje standard pro pracovní osvětlení již od roku 1935.',
    price: '295',
    currency: 'EUR',
    imageUrl: 'https://images.unsplash.com/photo-1513506003011-3b3215099b8e?q=80&w=1000&auto=format&fit=crop',
    affiliateLink: 'https://anglepoise.com',
    tags: ['Lighting', 'Classic', 'Desk'],
    category: 'lighting',
    createdAt: 1715000000002,
  },
  {
    id: '4',
    title: 'Eames House Bird',
    description: 'Cenný majetek Charlese a Ray Eamesových. Tento černý dřevěný pták dodává nádech historie moderny poloviny století.',
    price: '225',
    currency: 'EUR',
    imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1000&auto=format&fit=crop',
    affiliateLink: 'https://vitra.com',
    tags: ['Decor', 'Art', 'Vitra'],
    category: 'home',
    createdAt: 1715000000003,
  }
];

export const INITIAL_PAGES: StaticPage[] = [
  {
    id: 'legal-privacy',
    slug: 'ochrana-osobnich-udaju',
    title: 'Ochrana osobních údajů (GDPR)',
    lastUpdated: 1715000000000,
    content: `
      <h2>1. Úvodní ustanovení</h2>
      <p>Vaše soukromí je pro Silkroad.cz prioritou. Tyto zásady popisují, jak shromažďujeme a používáme data v souladu s nařízením GDPR.</p>
      
      <h2>2. Shromažďovaná data</h2>
      <p><strong>Newsletter:</strong> Pokud se přihlásíte k odběru, uchováváme vaši e-mailovou adresu. Tento údaj slouží výhradně pro zasílání informací o novinkách a lze jej kdykoli smazat na vyžádání.</p>
      <p><strong>Cookies:</strong> Používáme nezbytné cookies pro funkčnost webu a analytické nástroje třetích stran pro zlepšení služeb.</p>

      <h2>3. Vaše práva</h2>
      <p>Máte právo na přístup ke svým údajům, jejich opravu nebo výmaz. Kontaktujte nás prostřednictvím sociální sítě X pro jakékoli dotazy.</p>
    `
  },
  {
    id: 'legal-terms',
    slug: 'vseobecne-podminky',
    title: 'Všeobecné obchodní podmínky',
    lastUpdated: 1715000000000,
    content: `
      <h2>1. Provozovatel</h2>
      <p>Web Silkroad.cz je provozován jako kurátorský katalog designových produktů.</p>
      
      <h2>2. Povaha služby</h2>
      <p>Silkroad.cz není internetový obchod (e-shop). Neprodáváme zboží přímo. Veškeré transakce probíhají na stránkách třetích stran (prodejců), na které naše odkazy směřují.</p>

      <h2>3. Odpovědnost</h2>
      <p>Neneseme odpovědnost za dostupnost, cenu, kvalitu nebo dodání zboží odkazovaného na tomto webu. Informace jsou aktualizovány průběžně, ale mohou se lišit od finální nabídky prodejce.</p>
    `
  },
  {
    id: 'legal-affiliate',
    slug: 'affiliate-prohlaseni',
    title: 'Affiliate Prohlášení',
    lastUpdated: 1715000000000,
    content: `
      <h2>Transparentnost výdělku</h2>
      <p>Silkroad.cz je účastníkem několika affiliate programů (partnerských programů).</p>
      <p>To znamená, že pokud kliknete na odkaz u produktu a následně provedete nákup, můžeme získat malou provizi. Tato provize <strong>nezvyšuje</strong> cenu, kterou zaplatíte.</p>
      <p>Náš výběr produktů je založen čistě na designové kvalitě a estetice, nikoliv na výši provize.</p>
    `
  },
  {
    id: 'page-contact',
    slug: 'kontakt',
    title: 'Kontakt',
    lastUpdated: 1715000000000,
    content: `
      <h2>Spojení</h2>
      <p>Pro dotazy, spolupráci nebo kurátorské návrhy nás kontaktujte.</p>
      
      <h2>Email</h2>
      <p><a href="mailto:info@silkroad.cz" class="underline hover:text-te-orange">info@silkroad.cz</a></p>
      
      <h2>Sociální sítě</h2>
      <p>Sledujte nás na platformě X pro nejnovější dropy a aktualizace.</p>
      <p><a href="https://x.com/silkroad_cz" target="_blank" rel="noopener noreferrer" class="underline hover:text-te-orange">@silkroad_cz</a></p>
    `
  }
];
