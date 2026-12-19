export type Locale = 'en' | 'id' | 'ru';

export interface PageMeta {
  path: string;
  title: string;
  description: string;
  lang: Locale;
  alternatePath?: string;
}

export const CHECKOUT_PAGES = [
  {
    path: '/checkout',
    title: 'Donation checkout',
    description: 'Choose a donation provider for Anak Kita Foundation.',
    lang: 'en',
  },
  {
    path: '/paypal-checkout',
    title: 'PayPal checkout',
    description: 'Continue to the official Anak Kita Foundation PayPal page.',
    lang: 'en',
  },
  {
    path: '/order-confirmation',
    title: 'Donation confirmation',
    description: 'Find out where to check your donation receipt.',
    lang: 'en',
  },
] as const;

export const SITE_PAGES: PageMeta[] = [
  {
    path: '/',
    title: 'Anak Kita Foundation',
    description:
      'Anak Kita Foundation — a non-profit organization based in Indonesia, officially registered as Yayasan Puri Anak Semesta. We exist to rescue abandoned children and help desperate pregnant mothers.',
    lang: 'en',
    alternatePath: '/in/rumah',
  },
  {
    path: '/about',
    title: 'About us',
    description:
      'About Anak Kita Foundation (Yayasan Puri Anak Semesta): our mission, why we exist, who we are, and official legitimacy documents and annual reports.',
    lang: 'en',
    alternatePath: '/in/tentang-kami',
  },
  {
    path: '/actions/big-umbrella-program',
    title: '“BIG UMBRELLA” PROGRAM',
    description:
      'Anak Kita operates as a Big Umbrella to other non-profit children’s institutions across Indonesia through food, dormitory, human resource, scholarship, renovation, and hospitality food waste programs.',
    lang: 'en',
    alternatePath: '/in/actions/program-payung-besar',
  },
  {
    path: '/actions/operation-rescue',
    title: 'OPERATION RESCUE',
    description:
      'Front line of response across Bali, Java, and Lombok when an abandoned infant or child is found, in collaboration with local communities, police, and social departments.',
    lang: 'en',
    alternatePath: '/in/actions/aksi-penyelamatan',
  },
  {
    path: '/actions/evergreen-home',
    title: 'EVERGREEN HOME',
    description:
      'Our Home for children and mothers in Nusa Dua, Bali — an architectural sanctuary accommodating up to one hundred children comfortably on an 11,000 m² forested hill plot.',
    lang: 'en',
    alternatePath: '/in/actions/rumah-evergreen',
  },
  {
    path: '/actions/support-a-mother',
    title: 'SUPPORT A MOTHER',
    description:
      'Building Rumah Ibu (Safe Home) in Gianyar, Bali — a peaceful sanctuary, hotline, employment program, and nursery supporting single pregnant mothers in desperate situations.',
    lang: 'en',
    alternatePath: '/in/actions/dukungan-kepada-ibu',
  },
  {
    path: '/donate',
    title: 'Donate',
    description:
      'Support Anak Kita Foundation (Yayasan Puri Anak Semesta) via PayPal, Wise, DonorBox, BRI bank transfer, USDT (TRC20), or QRIS.',
    lang: 'en',
    alternatePath: '/in/mendonasikan',
  },
  {
    path: '/in/rumah',
    title: 'Rumah',
    description:
      'Yayasan Anak Kita (Yayasan Puri Anak Semesta) — organisasi nirlaba di Indonesia untuk menyelamatkan anak-anak terlantar dan membantu para ibu hamil yang putus asa.',
    lang: 'id',
    alternatePath: '/',
  },
  {
    path: '/in/tentang-kami',
    title: 'Tentang Kami',
    description:
      'Tentang Yayasan Anak Kita (Yayasan Puri Anak Semesta): misi kami, mengapa kami hadir, siapakah kami, serta dokumen legalitas dan laporan tahunan resmi.',
    lang: 'id',
    alternatePath: '/about',
  },
  {
    path: '/in/actions/program-payung-besar',
    title: 'Program “Payung Besar”',
    description:
      'Yayasan Anak Kita beroperasi sebagai Payung Besar bagi lembaga anak nirlaba lain di Indonesia melalui program makanan, keperluan asrama, SDM, beasiswa, renovasi, dan solusi sisa makanan.',
    lang: 'id',
    alternatePath: '/actions/big-umbrella-program',
  },
  {
    path: '/in/actions/aksi-penyelamatan',
    title: 'AKSI PENYELAMATAN',
    description:
      'Garda depan tanggap cepat saat bayi atau anak terlantar ditemukan di Bali, Jawa, dan Lombok, bekerja sama dengan komunitas lokal, kepolisian, dan dinas sosial.',
    lang: 'id',
    alternatePath: '/actions/operation-rescue',
  },
  {
    path: '/in/actions/rumah-evergreen',
    title: 'Rumah “Evergreen”',
    description:
      'Rumah Kita untuk anak-anak dan ibu di area Nusa Dua, Bali — hunian aman dan ramah anak di atas lahan seluas 11.000 m² yang mampu menampung hingga seratus anak.',
    lang: 'id',
    alternatePath: '/actions/evergreen-home',
  },
  {
    path: '/in/actions/dukungan-kepada-ibu',
    title: 'Dukungan kepada Ibu',
    description:
      'Membangun Rumah Ibu (Rumah yang Aman) di Gianyar, Bali — tempat berlindung, hotline, dukungan kerja, dan pengasuhan bayi untuk ibu hamil tunggal yang putus asa.',
    lang: 'id',
    alternatePath: '/actions/support-a-mother',
  },
  {
    path: '/in/mendonasikan',
    title: 'MENDONASIKAN',
    description:
      'Dukung Yayasan Anak Kita (Yayasan Puri Anak Semesta) melalui PayPal, Wise, DonorBox, transfer Bank BRI, USDT (TRC20), atau QRIS.',
    lang: 'id',
    alternatePath: '/donate',
  },
  {
    path: '/ru/sponsorship',
    title:
      'ANAK KITA FOUNDATION - Фонд помощи детям всех возрастов и беременным одиноким женщинам в отчаянном положении.',
    description:
      'Партнерство с благотворительным фондом Anak Kita Foundation в Индонезии. Инвестируйте в нематериальные активы и устойчивое развитие.',
    lang: 'ru',
    alternatePath: '/',
  },
  ...CHECKOUT_PAGES,
];

export const SITE_TITLE = SITE_PAGES[0].title;
export const SITE_DESCRIPTION = SITE_PAGES[0].description;

export const PAGE_META_MAP = new Map<string, PageMeta>(
  SITE_PAGES.map((p) => [p.path, p]),
);

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

export function getPageMeta(pathname: string): PageMeta | undefined {
  return PAGE_META_MAP.get(normalizePathname(pathname));
}
