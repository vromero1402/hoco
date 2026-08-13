export interface GlobalDistributorRegion {
  id: string;
  name: string;
  storesCount: string;
  countriesCount: string;
  description: string;
  flagships: string[];
  headquarters: string;
}

export const BRAND_STATS = [
  { label: 'Años de Trayectoria', value: '16+', detail: 'Fundada en 2009 en Shenzhen' },
  { label: 'Países & Regiones', value: '100+', detail: 'Presencia global en los 5 continentes' },
  { label: 'Tiendas de Marca', value: '3,000+', detail: 'Franquicias y concept stores oficiales' },
  { label: 'Centro Logístico', value: '50,000 m²', detail: 'Almacén automatizado con despacho express' },
];

export const VALID_TEST_CODES: Record<string, {
  productName: string;
  sku: string;
  batchNumber: string;
  productionDate: string;
  factoryCode: string;
}> = {
  'HOCO-8899-2471-9012': {
    productName: 'HOCO EQ23 ANC Pro Wireless Earbuds (Original)',
    sku: 'EQ23-PRO-ANC',
    batchNumber: 'HC-2025-SZ09A',
    productionDate: '2025-01-18',
    factoryCode: 'SZ-PLANT-04',
  },
  'HOCO-5512-9830-4118': {
    productName: 'HOCO C112 100W GaN 4-Port Fast Charger (Original)',
    sku: 'C112-100W-GAN',
    batchNumber: 'HC-2025-GN11C',
    productionDate: '2025-02-04',
    factoryCode: 'DG-PLANT-02',
  },
  'HOCO-7733-1029-6543': {
    productName: 'HOCO Y22 Ultra AMOLED Smartwatch (Original)',
    sku: 'Y22-ULTRA-TITAN',
    batchNumber: 'HC-2025-WT03F',
    productionDate: '2025-01-29',
    factoryCode: 'SZ-PLANT-01',
  },
  'HOCO-9988-1122-3344': {
    productName: 'HOCO CA120 MagSafe Qi2 15W Car Mount (Original)',
    sku: 'CA120-QI2-MAG',
    batchNumber: 'HC-2025-CR08B',
    productionDate: '2025-02-10',
    factoryCode: 'SZ-PLANT-07',
  }
};

export const GLOBAL_REGIONS: GlobalDistributorRegion[] = [
  {
    id: 'latam',
    name: 'América Latina & Caribe',
    storesCount: '650+',
    countriesCount: '18 Países',
    description: 'Fuerte presencia en México, Colombia, Chile, Perú, Brasil, Argentina y Centroamérica con soporte mayorista local y almacenes de distribución rápida.',
    flagships: ['Ciudad de México (Centro Histórico)', 'Bogotá (Unilago)', 'Santiago de Chile', 'Lima (Miraflores)', 'São Paulo (Santa Ifigênia)'],
    headquarters: 'Miami / Ciudad de México Logistics Hub',
  },
  {
    id: 'europe',
    name: 'Europa & Reino Unido',
    storesCount: '800+',
    countriesCount: '28 Países',
    description: 'Distribución en España, Italia, Alemania, Polonia, Francia, Grecia y Reino Unido con certificaciones CE, RoHS y WEEE completas.',
    flagships: ['Madrid (Gran Vía Area)', 'Barcelona', 'Milán', 'Varsovia', 'Atenas'],
    headquarters: 'Rotterdam & Madrid Regional Office',
  },
  {
    id: 'asia',
    name: 'Asia Pacífico & Sudeste Asiático',
    storesCount: '1,100+',
    countriesCount: '22 Países',
    description: 'Base corporativa central en Shenzhen con miles de puntos de venta en Tailandia, Vietnam, Filipinas, Malasia, Indonesia e India.',
    flagships: ['Shenzhen Huaqiangbei Flagship', 'Bangkok MBK Center', 'Manila', 'Kuala Lumpur', 'Yakarta'],
    headquarters: 'HOCO Technology Building, Longhua District, Shenzhen',
  },
  {
    id: 'mena',
    name: 'Medio Oriente & África',
    storesCount: '450+',
    countriesCount: '25 Países',
    description: 'Red comercial líder en Dubái (EAU), Arabia Saudita, Egipto, Marruecos, Sudáfrica, Nigeria y Kenia.',
    flagships: ['Dubái Deira Electronics Market', 'Riad', 'El Cairo', 'Casablanca', 'Johannesburgo'],
    headquarters: 'Dubái Silicon Oasis Trade Hub',
  },
];

export const EXHIBITIONS = [
  {
    title: 'Global Sources Mobile Electronics Show Hong Kong 2025',
    location: 'AsiaWorld-Expo, Hong Kong',
    date: '18 - 21 Abril 2025',
    booth: 'Hall 1, Stand 1B18 & 1B20',
    description: 'Presentación exclusiva de la nueva línea Qi2 Magnetic Ecosystem, cargadores GaN 140W y auriculares ANC Pro con IA.',
    status: 'Próxima Feria',
  },
  {
    title: 'Feria de Cantón (China Import and Export Fair) - Fase 1',
    location: 'Pazhou Complex, Guangzhou, China',
    date: '15 - 19 Octubre 2025',
    booth: 'Pabellón de Electrónica 4.1 F22-26',
    description: 'Encuentro con más de 2,000 distribuidores internacionales para firma de franquicias y exclusividades territoriales.',
    status: 'Confirmado',
  },
  {
    title: 'IFA Berlin 2025 - Global Consumer Electronics',
    location: 'Messe Berlin, Alemania',
    date: '5 - 9 Septiembre 2025',
    booth: 'Hall 3.2, Tech Village',
    description: 'Exhibición de la serie HOCO Selected para el mercado de la Unión Europea con empaques 100% biodegradables FSC.',
    status: 'En Preparación',
  },
];

export const BRAND_PILLARS = [
  {
    icon: 'Sparkles',
    title: 'Make Something You Love',
    desc: 'Nuestra filosofía principal: fusionar diseño industrial contemporáneo, colores vivos y materiales premium para crear productos que enamoren a los usuarios en su día a día.',
  },
  {
    icon: 'ShieldCheck',
    title: 'Control de Calidad Riguroso',
    desc: 'Cada producto pasa por más de 32 pruebas de laboratorio: envejecimiento a alta temperatura, flexión de cables de 10,000 ciclos y pruebas de impacto.',
  },
  {
    icon: 'Zap',
    title: 'Vanguardia Tecnológica',
    desc: 'Adoptamos tempranamente los estándares más modernos: GaN III Fast Charge, Qi2 Wireless, Bluetooth 5.4, audio espacial y pantallas AMOLED HD.',
  },
  {
    icon: 'Truck',
    title: 'Cadena de Suministro Global',
    desc: 'Centro logístico automatizado de 50,000m² con capacidad de despacho de contenedores en 48 horas para nuestros distribuidores en todo el mundo.',
  },
];
