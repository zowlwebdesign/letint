import { urlForImage } from '../sanity/lib/image'
import { looksSpanish } from './english-guard'

export interface TrustBadge {
  title: string
  description: string
}

export interface HeroData {
  tags: string[]
  headline: string
  subheadline: string
  manufacturerKeepsTitle?: string
  manufacturerKeeps: string[]
  letProAssumesTitle?: string
  letProAssumes: string[]
  trustBadges: TrustBadge[]
  primaryCta: { label: string; href: string }
  secondaryCta: { label: string; href: string }
  backgroundImage?: any
  statNumber?: string
  statLabel?: string
}

export interface SolutionDetail {
  title: string
  intro: string
  steps: { title: string; description: string }[]
}

export interface SolutionData {
  /** Stable id used in anchors (#solution-after-sales) and in ?solution= form preselection */
  slug: string
  number: string
  badge: string
  title: string
  whenApplies: string
  industryApplication: string
  capabilityTags: string[]
  footnote?: string
  /** Short detail shown inside the solution block (01 and 02 embed their own sections instead) */
  detail?: SolutionDetail
}

/** Ids accepted by ?solution= and the value stored in the solar lead form */
export const SOLUTION_FORM_VALUES: Record<string, string> = {
  'after-sales': 'After-sales & warranties',
  'regulatory-holder': 'Regulatory holder in Colombia',
  samples: 'Samples, demos & prototypes',
  cpe: 'Customer Premises Equipment (CPE)',
  general: 'General operational review',
}

const SOLUTION_SLUGS = ['after-sales', 'regulatory-holder', 'samples', 'cpe']

export interface ProblemCard {
  label: string
  title: string
  description: string
}

export interface ProblemData {
  title: string
  intro: string
  cards: ProblemCard[]
  compareTitle: string
  compareSlow: { label: string; value: string }
  compareFast: { label: string; value: string }
}

export interface LetUnit {
  name: string
  country: string
  role: string
}

export const problemDataEn: ProblemData = {
  title: 'When an inverter fails in Colombia, how long does your customer wait?',
  intro: 'Two problems decide whether a warranty holds up. Both start when after-sales depends on a distributor.',
  cards: [
    {
      label: 'Problem 1',
      title: 'Prolonged downtime',
      description:
        'The replacement ships from the factory. The plant waits for weeks while the unit travels and clears customs, and every day of waiting is lost generation.',
    },
    {
      label: 'Problem 2',
      title: 'RMA with no single owner',
      description:
        'Approval, pickup, export, repair and re-entry split between a distributor, a forwarder and a customs broker. Nobody follows the serial number end to end.',
    },
  ],
  compareTitle: 'Time to put a working unit back in the field',
  compareSlow: { label: 'Replacement shipped from the factory', value: 'weeks' },
  compareFast: { label: 'From local stock (FSL)', value: 'days' },
}

export const letUnitsEn: LetUnit[] = [
  {
    name: 'LET INT',
    country: 'United States',
    role: 'U.S. entity in Florida. Single point of contact and coordination with the manufacturer.',
  },
  {
    name: 'LET PRO',
    country: 'Colombia',
    role: 'Legal and operating arm under mandate: Importer and Exporter of Record and regulatory holder.',
  },
  {
    name: 'LET ADA',
    country: 'Colombia',
    role: 'Customs agency of LET Logistics: clearance, temporary export and re-importation regimes.',
  },
  {
    name: 'LET LOG',
    country: 'Colombia',
    role: 'LET Logistics: warehousing, serial-number inventory, last-mile distribution and reverse logistics.',
  },
]

export interface WarrantyStep {
  stepNumber: string
  title: string
  description: string
}

export interface FeaturedSolutionFlow {
  title: string
  subheadline: string
  steps: WarrantyStep[]
  callout: {
    title: string
    description: string
  }
}

export interface Capability {
  code: string
  title: string
  description: string
}

export interface RegulationData {
  title: string
  description: string
  checklistTitle: string
  checklistItems: string[]
}

export interface CaseStudyMetric {
  value: string
  label: string
}

export interface CaseStudyData {
  badge: string
  title: string
  problemDescription: string
  solutionDescription: string
  metrics: CaseStudyMetric[]
}

export interface OtherIndustryItem {
  id: string
  title: string
  badge: string
  badgeType: 'current' | 'upcoming'
  description: string
  href?: string
}

export interface SectionImageData {
  src: string
  alt: string
}

export interface SectionImages {
  warranty: SectionImageData
  capabilities: SectionImageData
  caseStudy: SectionImageData
}

export const defaultSectionImages: SectionImages = {
  warranty: {
    src: '/images/solar/warranty-technician.webp',
    alt: 'Technician servicing installed solar equipment on site',
  },
  capabilities: {
    src: '/images/solar/capabilities-warehouse.webp',
    alt: 'Warehouse racking with pallets identified by serial and barcode labels',
  },
  caseStudy: {
    src: '/images/solar/case-trackers.webp',
    alt: 'Utility-scale solar tracker field',
  },
}

export interface SolarPageData {
  lang: 'es' | 'en'
  meta: {
    title: string
    description: string
  }
  hero: HeroData
  solutionsTitle?: string
  solutionsIntro: string
  solutions: SolutionData[]
  customSolutionCard: {
    title: string
    description: string
    badge: string
    ctaText: string
    ctaHref: string
  }
  featuredSolutionFlow: FeaturedSolutionFlow
  operationalCapabilities: Capability[]
  regulation: RegulationData
  caseStudy: CaseStudyData
  otherIndustries: {
    title: string
    subtitle: string
    items: OtherIndustryItem[]
  }
  legalDisclaimer: string
  images: SectionImages
}

export const solarDataEs: SolarPageData = {
  lang: 'es',
  meta: {
    title: 'RMA y Garantías Solares en Colombia | LET PRO',
    description:
      'Reduzca el tiempo de inactividad solar en Colombia: stock FSL de reemplazo, ciclo RMA completo, IOR/EOR y RETIE para inversores, baterías, BESS y seguidores.',
  },
  hero: {
    tags: ['INVERSORES', 'BATERÍAS', 'BESS', 'SEGUIDORES SOLARES'],
    headline: 'Usted conserva la marca, el producto y el cliente. LET PRO es su brazo legal y operativo en Colombia.',
    subheadline:
      'Los dos grandes problemas de la posventa fotovoltaica son el downtime prolongado y la gestión del RMA de principio a fin, empezando por la garantía del inversor. Para inversores, baterías de almacenamiento y seguidores solares, LET PRO cumple garantías, sostiene certificados, envía muestras y despliega equipos en Colombia, sin constituir una sociedad local y sin ceder el control a un distribuidor.',
    backgroundImage: '/images/solar/hero-bess.webp',
    statNumber: '18+',
    statLabel: 'Años de operación en Colombia · Desde 2006',
    manufacturerKeeps: [
      'La titularidad de su marca y de sus certificados',
      'La propiedad de sus equipos y repuestos',
      'La relación directa con sus clientes y distribuidores',
    ],
    letProAssumes: [
      'La representación ante DIAN, SIC y organismos RETIE',
      'El rol de importador y exportador de record (IOR / EOR)',
      'La operación física, custodia FSL y trazabilidad por serie',
    ],
    primaryCta: {
      label: 'Solicitar una revisión de su operación',
      href: '#contacto',
    },
    secondaryCta: {
      label: 'Ver las cuatro soluciones',
      href: '#soluciones',
    },
    trustBadges: [
      {
        title: 'Desde 2006',
        description: 'Respaldo de LET: LET INT en EE. UU. y LET PRO, LET ADA y LET LOG en Colombia, con operación propia.',
      },
      {
        title: 'Agencia de aduanas',
        description: 'Nacionalización y regímenes especiales ejecutados dentro del mismo grupo.',
      },
      {
        title: 'Operación activa',
        description: 'Programa de posventa vigente para una importante empresa global del sector PV.',
      },
      {
        title: 'Red WFA',
        description: 'Miembro de World Freight Alliance para la coordinación en origen.',
      },
    ],
  },
  solutionsIntro:
    'Pueden contratarse por separado o encadenarse a medida que crece la operación: de las muestras al certificado, y del certificado a la posventa y los equipos en sede del cliente.',
  solutions: [
    {
      slug: 'after-sales',
      number: '01',
      badge: 'Solución insignia',
      title: 'Programa de posventa y garantías',
      whenApplies:
        'El fabricante vende a través de distribuidores y debe cumplir garantías de largo plazo sin depender de ellos para su operación de posventa.',
      industryApplication:
        'Inversores, baterías y seguidores solares con garantías de 10 años o más, reemplazos en días y no en semanas, y control de la información de fallas por número de serie.',
      capabilityTags: ['IOR', 'EOR', 'FSL', 'SN', 'RMA'],
    },
    {
      slug: 'regulatory-holder',
      number: '02',
      badge: 'Cumplimiento normativo',
      title: 'Titular regulatorio en Colombia',
      whenApplies:
        'El producto requiere certificado o registro local y el fabricante no quiere ceder esa titularidad a un distribuidor.',
      industryApplication:
        'Titularidad del certificado de conformidad RETIE ante el organismo certificador, y autorización de importadores y distribuidores bajo control de la marca.',
      capabilityTags: ['ICR', 'RETIE', 'SIC', 'INVIMA'],
    },
    {
      slug: 'samples',
      number: '03',
      badge: 'Desarrollo comercial',
      title: 'Muestras, demostraciones y prototipos',
      whenApplies:
        'El fabricante envía unidades a prospectos o socios que no están registrados como importadores.',
      industryApplication:
        'Equipos para pruebas técnicas, prototipos, estudios de factibilidad y ferias, con retorno a origen o nacionalización si el cliente compra.',
      capabilityTags: ['IOR', 'EOR', 'PROTOTYPE', 'TESTING'],
    },
    {
      slug: 'cpe',
      number: '04',
      badge: 'Energía como servicio',
      title: 'Customer Premises Equipment (CPE)',
      whenApplies:
        'El fabricante presta un servicio bajo contrato y el equipo sigue siendo de su propiedad mientras opera en las instalaciones del cliente.',
      industryApplication:
        'Sistemas de almacenamiento, monitoreo o generación en esquemas de energía como servicio, bajo la figura de comodato, con trazabilidad y retiro al final del contrato.',
      capabilityTags: ['SN', 'ICR', 'SLA', 'BESS'],
      footnote: 'Sujeto a aprobación previa del caso',
    },
  ],
  customSolutionCard: {
    title: '¿Su caso no encaja exactamente en una de estas cuatro?',
    description:
      'Las soluciones se diseñan sobre los mismos componentes. Una revisión inicial define la combinación correcta para su operación.',
    badge: 'Estructuración caso a caso',
    ctaText: 'Describir mi caso',
    ctaHref: '#contacto',
  },
  featuredSolutionFlow: {
    title:
      'Cuando un inversor falla, el reemplazo ya está en Colombia, y la unidad reparada o de reemplazo reingresa sin pagar tributos, siempre que la unidad dañada se haya exportado temporalmente con ese fin.',
    subheadline:
      'El ciclo completo de una garantía, operado por un solo responsable y documentado unidad por unidad.',
    steps: [
      {
        stepNumber: '01',
        title: 'Falla reportada',
        description: 'El fabricante aprueba la garantía e indica la unidad de reemplazo.',
      },
      {
        stepNumber: '02',
        title: 'Reemplazo desde stock local',
        description: 'Salida por número de serie desde la custodia en Colombia (FSL).',
      },
      {
        stepNumber: '03',
        title: 'Last Mile Distribution y recolección',
        description:
          'Entrega al instalador o usuario final y retiro de la unidad dañada, con registro de su serie.',
      },
      {
        stepNumber: '04',
        title: 'Exportación temporal',
        description:
          'Salida temporal de la parte o el equipo dañado a fábrica para reparación o reemplazo, con LET PRO como exportador de record.',
      },
      {
        stepNumber: '05',
        title: 'Reimportación sin nuevos tributos',
        description:
          'Reingreso de la unidad reparada o de reemplazo sin pago de tributos aduaneros, siempre que la unidad dañada se haya exportado temporalmente con ese fin, en los términos de la regulación aduanera.',
      },
      {
        stepNumber: '06',
        title: 'Reposición del stock',
        description: 'La unidad reingresa a la custodia local, lista para la siguiente garantía.',
      },
    ],
    callout: {
      title: 'El compromiso ante la aduana lo asume LET PRO',
      description:
        'LET PRO constituye y responde ante Colombian Customs por el compromiso de retorno de la parte o el equipo reparado o de reemplazo. El fabricante no necesita entidad local ni garantías aduaneras propias para operar su posventa en Colombia.',
    },
  },
  operationalCapabilities: [
    {
      code: 'ICR',
      title: 'International Compliance Representative',
      description: 'Colombian Customs, organismos RETIE, SIC y MinCIT/VUCE.',
    },
    {
      code: 'IOR / EOR',
      title: 'Importador y exportador de record',
      description: 'Envíos sin valor comercial, temporales y de retorno.',
    },
    {
      code: 'INBOUND',
      title: 'Logística de entrada y nacionalización',
      description: 'De origen a bodega, con recepción documentada y verificación técnica.',
    },
    {
      code: 'FSL',
      title: 'Custodia de stock en destino',
      description: 'Equipos y repuestos listos en Colombia para despacho inmediato.',
    },
    {
      code: 'WMS',
      title: 'Sistema de gestión de bodega',
      description: 'Cada movimiento registrado en un solo sistema, desde la recepción hasta la entrega.',
    },
    {
      code: 'SN',
      title: 'Inventario por número de serie',
      description: 'Trazabilidad unidad por unidad en todo el ciclo.',
    },
    {
      code: 'LMD',
      title: 'Last Mile Distribution',
      description: 'Despacho nacional hasta cualquier municipio, con prueba de entrega (POD) por número de serie.',
    },
    {
      code: 'RMA',
      title: 'Logística de reversa',
      description: 'Recolección, diagnóstico preliminar, consolidación y retorno a fábrica.',
    },
  ],
  regulation: {
    title: 'RETIE 2024: sin certificado de conformidad, el equipo no se nacionaliza.',
    description:
      'Desde la Resolución 40117 de 2024, los inversores para sistemas fotovoltaicos, los paneles de 100 W o más, los controladores de carga y las baterías requieren certificado de conformidad de producto para importarse y comercializarse en Colombia. Quién figura como titular de ese certificado define quién controla la entrada de la marca al país. Con LET PRO como titular regulatorio, ese control permanece en el fabricante.',
    checklistTitle: 'Antes de embarcar, se verifica:',
    checklistItems: [
      'Certificado RETIE vigente y su alcance por referencia.',
      'Clasificación arancelaria y tributos aplicables.',
      'Régimen aduanero adecuado: definitivo, temporal o de retorno.',
      'Licencias o excepciones ante MinCIT/VUCE.',
      'Requisitos para baterías de litio como mercancía peligrosa.',
      'Elegibilidad de incentivos de la Ley 1715 con certificado UPME.',
    ],
  },
  caseStudy: {
    badge: 'CASO DE REFERENCIA CONFIDENCIAL',
    title: 'Importante empresa global del sector PV',
    problemDescription:
      'Con varios años de presencia en Colombia a través de distribuidores y garantías de hasta 10 años, la marca operaba su posventa por medio de uno de ellos, perdiendo visibilidad del stock, de los tiempos reales de reemplazo y de las fallas reportadas.',
    solutionDescription:
      'Con LET PRO, la marca recuperó el control de su posventa: stock propio en Colombia, inventario por número de serie, reemplazos directos en días y retorno documentado de unidades a fábrica para su análisis, sin constituir sociedad local ni depender de su distribuidor.',
    metrics: [
      { value: '24+', label: 'referencias en custodia' },
      { value: '18+', label: 'ciudades atendidas' },
      { value: '48h', label: 'tiempo promedio de reemplazo' },
      { value: '99.8%', label: 'exactitud de inventario' },
    ],
  },
  otherIndustries: {
    title: 'Las mismas soluciones, aplicadas a cada industria.',
    subtitle:
      'Cada industria tiene su propia regulación y su propio ciclo de posventa. Los componentes son los mismos; cambia la forma de combinarlos.',
    items: [
      {
        id: 'energia-solar',
        title: 'Energía solar y almacenamiento',
        badge: 'Esta página',
        badgeType: 'current',
        description:
          'Paneles, inversores, baterías y BESS: RETIE, garantías de largo plazo y stock local por número de serie.',
        href: '/industries/solar-energy',
      },
      {
        id: 'salud',
        title: 'Dispositivos regulados y salud',
        badge: 'Próximamente',
        badgeType: 'upcoming',
        description:
          'Productos sujetos a reglamentos técnicos de la SIC o a INVIMA: titularidad regulatoria, muestras para demostración y venta directa a clínicas y hospitales.',
        href: '#',
      },
      {
        id: 'ti',
        title: 'TI y telecomunicaciones',
        badge: 'Próximamente',
        badgeType: 'upcoming',
        description:
          'Equipos de alto valor para bancos, BPO y centros de datos: equipos propios en sede del cliente, stock de repuestos para SLA y retiro al fin del contrato.',
        href: '#',
      },
    ],
  },
  legalDisclaimer:
    'LET — LET INT (EE. UU.) · LET PRO, LET ADA y LET LOG (Colombia). Los servicios de importación y exportación de record, representación regulatoria y custodia local se estructuran mediante contratos de mandato y están sujetos a la aprobación de la División de KYC y Cumplimiento de LET y a la validación previa de cada caso. La información regulatoria es de carácter general y no reemplaza la verificación caso a caso.',
  images: defaultSectionImages,
}

export const solarDataEn: SolarPageData = {
  lang: 'en',
  meta: {
    title: 'Solar RMA & Warranty Logistics in Colombia | LET Group',
    description:
      'Cut solar downtime in Colombia: swap-ready FSL (Forward Stocking Location) stock, full RMA cycle, IOR/EOR and RETIE (Colombian Technical Regulation for Electrical Installations) compliance for inverters, batteries, BESS and trackers.',
  },
  hero: {
    tags: ['INVERTERS', 'BATTERIES', 'BESS', 'SOLAR TRACKERS'],
    headline: 'You keep the brand, the product, and the customer. LET PRO is your legal and operating arm in Colombia.',
    subheadline:
      'Prolonged downtime and end-to-end RMA management are the two biggest after-sales problems in photovoltaics, starting with inverter warranties. Every hour a unit is down costs your customer lost generation and costs you warranty credibility. For inverters, storage batteries, and solar trackers, LET PRO eliminates prolonged downtime with swap-ready stock in Colombia and manages the full RMA cycle—collection, temporary export, re-importation, and restocking—without you needing a local entity or depending on a distributor.',
    backgroundImage: '/images/solar/hero-bess.webp',
    statNumber: '18+',
    statLabel: 'Years of operation in Colombia · Since 2006',
    manufacturerKeeps: [
      'Ownership of your brand and certificates',
      'Ownership of your equipment and spare parts',
      'Direct relationship with your customers and distributors',
    ],
    letProAssumes: [
      'Representation before Colombian Customs, SIC, and RETIE (Colombian Technical Regulation for Electrical Installations) certification bodies',
      'The role of Importer and Exporter of Record (IOR / EOR)',
      'Physical operations, FSL (Forward Stocking Location) custody, and serial traceability',
    ],
    primaryCta: {
      label: 'Request an operation review',
      href: '#contact',
    },
    secondaryCta: {
      label: 'See the four solutions',
      href: '#solutions',
    },
    trustBadges: [
      {
        title: 'Since 2006',
        description: 'Backed by LET: LET INT in the U.S. and LET PRO, LET ADA, and LET LOG in Colombia, with proprietary operations.',
      },
      {
        title: 'Customs Brokerage',
        description: 'Customs clearance and special regimes executed within the same corporate group.',
      },
      {
        title: 'Active Operation',
        description: 'Active after-sales warranty program for a leading global PV manufacturer.',
      },
      {
        title: 'WFA Network',
        description: 'Member of the World Freight Alliance for origin coordination.',
      },
    ],
  },
  solutionsIntro:
    'They can be deployed independently or linked as operations expand: from samples to certification, and from certification to after-sales and customer premises equipment.',
  solutions: [
    {
      slug: 'after-sales',
      number: '01',
      badge: 'Flagship Solution',
      title: 'After-Sales & Warranty Program',
      whenApplies:
        'The manufacturer sells through distributors and must fulfill long-term inverter warranties without depending on them—each day of downtime means lost solar generation for the end customer and eroded brand credibility.',
      industryApplication:
        'Swap-ready inverters, batteries, and trackers staged locally in Colombia (FSL). Upon approval, serialized replacements move immediately on a priority, mission-critical dispatch basis to maximize uptime.',
      capabilityTags: ['IOR', 'EOR', 'FSL', 'SN', 'RMA'],
    },
    {
      slug: 'regulatory-holder',
      number: '02',
      badge: 'Regulatory Compliance',
      title: 'Regulatory Holder in Colombia',
      whenApplies:
        'The product requires a local certificate or registry and the manufacturer does not want to yield ownership to a distributor.',
      industryApplication:
        'Holding the RETIE (Colombian Technical Regulation for Electrical Installations) certificate of conformity before accredited certification bodies, authorizing importers and distributors strictly under brand control.',
      capabilityTags: ['ICR (International Compliance Representative)', 'RETIE', 'SIC', 'INVIMA'],
    },
    {
      slug: 'samples',
      number: '03',
      badge: 'Commercial Expansion',
      title: 'Samples, Demos & Prototypes',
      whenApplies:
        'The manufacturer ships units to prospects or partners who are not registered importers.',
      industryApplication:
        'Equipment for technical testing, prototype validations, feasibility studies, and trade expos, with return to origin or customs clearance if the client purchases.',
      capabilityTags: ['IOR', 'EOR', 'PROTOTYPE', 'TESTING'],
      detail: {
        title: 'How a sample shipment runs',
        intro:
          'Units reach prospects and partners without them registering as importers, and every unit has a planned exit from day one.',
        steps: [
          {
            title: 'Case review',
            description: 'We confirm the units, their purpose and the RETIE status of each reference before anything ships.',
          },
          {
            title: 'Entry under the right regime',
            description: 'LET PRO imports as Importer of Record, under a temporary regime when the units are meant to go back.',
          },
          {
            title: 'Delivery and tracking',
            description: 'Units reach the test site, trade show or partner, registered by serial number.',
          },
          {
            title: 'Planned exit',
            description: 'Return to origin with LET PRO as Exporter of Record, or nationalization if the customer decides to buy.',
          },
        ],
      },
    },
    {
      slug: 'cpe',
      number: '04',
      badge: 'Energy as a Service',
      title: 'Customer Premises Equipment (CPE)',
      whenApplies:
        'The manufacturer provides a service under contract and retains equipment ownership while operating at the client’s facility.',
      industryApplication:
        'Storage, monitoring, or generation systems deployed under energy-as-a-service or bailment (comodato) agreements, with complete serial traceability and retrieval upon contract end.',
      capabilityTags: ['SN', 'ICR', 'SLA', 'BESS'],
      footnote: 'Subject to prior case approval',
      detail: {
        title: 'How equipment at the customer site is handled',
        intro:
          'The equipment stays yours for the whole contract. LET PRO holds it in Colombia on your behalf and documents where every unit is.',
        steps: [
          {
            title: 'Case approval',
            description: 'Each contract is reviewed first: equipment, term, customer site and the agreement that covers it.',
          },
          {
            title: 'Import and installation',
            description: 'Equipment enters with LET PRO as Importer of Record and is delivered to the site, recorded by serial number.',
          },
          {
            title: 'Operation and support',
            description: 'Spare parts and replacements from local stock, to meet the service levels agreed with your customer.',
          },
          {
            title: 'Retrieval at contract end',
            description: 'Units are collected and re-exported, redeployed or nationalized, as the contract requires.',
          },
        ],
      },
    },
  ],
  customSolutionCard: {
    title: 'Does your case not fit neatly into one of these four?',
    description:
      'Our solutions are engineered from the same operational building blocks. An initial review determines the exact combination for your model.',
    badge: 'Tailored Case Design',
    ctaText: 'Describe my case',
    ctaHref: '#contacto',
  },
  featuredSolutionFlow: {
    title:
      'When an inverter fails, the replacement is already in Colombia—and the repaired or replacement unit re-enters without paying duties, provided the damaged unit was temporarily exported for that purpose.',
    subheadline:
      'Zero distributor dependency. The complete RMA cycle, operated by a single accountable partner and documented serial by serial.',
    steps: [
      {
        stepNumber: '01',
        title: 'Failure Reported',
        description: 'The manufacturer approves the warranty claim and specifies the replacement unit.',
      },
      {
        stepNumber: '02',
        title: 'Replacement from Local Stock',
        description: 'Immediate dispatch by serial number from forward stock custody in Colombia (FSL).',
      },
      {
        stepNumber: '03',
        title: 'Last Mile Distribution & Collection',
        description:
          'Delivery to installer or site owner and simultaneous pickup of defective unit, recording serial number.',
      },
      {
        stepNumber: '04',
        title: 'Temporary Export',
        description:
          'Temporary export of the defective unit to the factory for repair or replacement, with LET PRO as Exporter of Record (EOR).',
      },
      {
        stepNumber: '05',
        title: 'Re-importation Without New Duties',
        description:
          'The repaired or replacement unit re-enters without payment of customs duties, provided the damaged unit was temporarily exported for that purpose, under compliant return regimes.',
      },
      {
        stepNumber: '06',
        title: 'Stock Replenishment',
        description: 'The unit re-enters local custody inventory, restocked and ready for the next warranty event.',
      },
    ],
    callout: {
      title: 'Customs accountability is assumed by LET PRO',
      description:
        'LET PRO files and guarantees before Colombian Customs the legal return commitment for the repaired or replacement unit. The manufacturer requires neither a Colombian subsidiary nor local customs collateral to fulfill warranties.',
    },
  },
  operationalCapabilities: [
    {
      code: 'ICR',
      title: 'International Compliance Representative',
      description: 'Colombian Customs, RETIE certification bodies, SIC, and MinCIT/VUCE.',
    },
    {
      code: 'IOR / EOR',
      title: 'Importer & Exporter of Record',
      description: 'Non-commercial, temporary, replacement, and warranty return shipments.',
    },
    {
      code: 'INBOUND',
      title: 'Inbound Freight & Customs Clearance',
      description: 'Origin to warehouse with documented intake, inspection, and formal clearance.',
    },
    {
      code: 'FSL',
      title: 'Forward Stocking Location (FSL)',
      description: 'Strategic spare parts and finished units staged locally for rapid dispatch.',
    },
    {
      code: 'WMS',
      title: 'WMS · Warehouse Management System',
      description: 'Every movement recorded in a single system, from receipt to delivery.',
    },
    {
      code: 'SN',
      title: 'Serial Number Inventory',
      description: 'Unit-by-unit end-to-end traceability across storage and transport.',
    },
    {
      code: 'LMD',
      title: 'Last Mile Distribution',
      description: 'Nationwide dispatch to any municipality, with proof of delivery (POD) by serial number.',
    },
    {
      code: 'RMA',
      title: 'Reverse Logistics (RMA)',
      description: 'Field collection, consolidation, and compliant export back to factory.',
    },
  ],
  regulation: {
    title: 'RETIE 2024: without a certificate of conformity, equipment cannot clear customs.',
    description:
      'Under Resolution 40117 of 2024, PV inverters, solar panels of 100 W or more, charge controllers, and batteries require a certificate of product conformity to enter and be commercialized in Colombia. Whomever holds that certificate controls brand entry into the country. With LET PRO as regulatory holder, that control stays strictly in the manufacturer’s hands.',
    checklistTitle: 'Pre-shipment verification checklist:',
    checklistItems: [
      'Valid RETIE certificate and verified scope per SKU/model.',
      'HS tariff classification and applicable taxes/duties.',
      'Proper customs regime: definitive, temporary, or return.',
      'Import licenses or exemptions via MinCIT/VUCE.',
      'Lithium battery hazardous material (HAZMAT) compliance.',
      'Clean energy tax incentive eligibility under Law 1715 with UPME certification.',
    ],
  },
  caseStudy: {
    badge: 'CONFIDENTIAL REFERENCE CASE',
    title: 'Leading global PV manufacturer',
    problemDescription:
      'With several years in Colombia via distributors and warranties of up to 10 years, the brand previously managed after-sales through a third-party distributor, losing visibility over staged inventory, actual SLA response times, and failure diagnostics.',
    solutionDescription:
      'With LET PRO, the manufacturer regained complete control: dedicated stock staged in Colombia, serial-level inventory tracking, direct field replacements in days, and compliant factory return of failed units, all without establishing a local subsidiary or distributor dependency.',
    metrics: [
      { value: '24+', label: 'SKUs in custody' },
      { value: '18+', label: 'cities served' },
      { value: '48h', label: 'average replacement time' },
      { value: '99.8%', label: 'inventory accuracy' },
    ],
  },
  otherIndustries: {
    title: 'The same solutions, applied across industries.',
    subtitle:
      'Each industry has its own regulatory framework and after-sales cycle. The core components remain consistent; what changes is how they are tailored.',
    items: [
      {
        id: 'energia-solar',
        title: 'Solar Energy & Storage',
        badge: 'Current page',
        badgeType: 'current',
        description:
          'Panels, inverters, batteries, and BESS: RETIE compliance, long-term warranties, and local serial-tracked inventory.',
        href: '/industries/solar-energy',
      },
      {
        id: 'salud',
        title: 'Regulated Devices & Healthcare',
        badge: 'Coming soon',
        badgeType: 'upcoming',
        description:
          'Products subject to SIC technical regulations or INVIMA: regulatory holding, clinical demo samples, and direct delivery to hospitals.',
        href: '#',
      },
      {
        id: 'ti',
        title: 'IT & Telecommunications',
        badge: 'Coming soon',
        badgeType: 'upcoming',
        description:
          'Mission-critical equipment for banks, BPOs, and data centers: manufacturer-owned client site deployments, SLA spares, and contract-end recovery.',
        href: '#',
      },
    ],
  },
  legalDisclaimer:
    'LET — LET INT (United States) · LET PRO, LET ADA, and LET LOG (Colombia). Importer and Exporter of Record, regulatory representation, and local custody services are structured through mandate agreements and are subject to approval by LET’s KYC & Compliance Division and prior case-by-case validation. Regulatory information is general in nature and does not replace case-specific verification.',
  images: defaultSectionImages,
}

/**
 * Resolve a CMS value for the requested language.
 * - Localized objects ({ en, es }) use the matching key.
 * - Plain strings are used as-is, except in English mode when they look like
 *   Spanish source text: then the English fallback copy wins, so the site
 *   never shows mixed languages.
 */
function pickStr(val: any, fallback: string = '', lang: 'es' | 'en' = 'en'): string {
  if (val === undefined || val === null || val === '') return fallback
  if (typeof val === 'object') {
    const picked = lang === 'en' ? val.en : val.es || val.en
    return typeof picked === 'string' && picked ? (lang === 'en' && looksSpanish(picked) ? fallback : picked) : fallback
  }
  const str = String(val)
  if (lang === 'en' && looksSpanish(str)) return fallback
  return str
}

/** Falls back to current copy when a CMS value still contains retired wording. */
function retire(value: string, retired: RegExp, fallback: string): string {
  return retired.test(value) ? fallback : value
}

function pickArr(val: any, fallback: string[] = [], lang: 'es' | 'en' = 'en'): string[] {
  if (!val) return fallback
  let items: string[] | null = null
  if (Array.isArray(val)) {
    items = val.map((item) =>
      typeof item === 'object' && item !== null ? item[lang] || item.text || item.en || item.es || '' : String(item)
    )
  } else if (typeof val === 'object' && Array.isArray(val[lang])) {
    items = val[lang]
  }
  if (!items || items.length === 0) return fallback
  if (lang === 'en' && items.some((i) => looksSpanish(i))) return fallback
  return items
}

function resolveSectionImages(doc: any, fallback: SectionImages): SectionImages {
  const pick = (key: keyof SectionImages): SectionImageData => {
    const field = doc?.[key]
    const src = field?.asset ? urlForImage(field)?.width(1800).url() : undefined
    if (!src) return fallback[key]
    const alt = typeof field.alt === 'string' && field.alt.trim() && !looksSpanish(field.alt) ? field.alt : fallback[key].alt
    return { src, alt }
  }
  return {
    warranty: pick('warranty'),
    capabilities: pick('capabilities'),
    caseStudy: pick('caseStudy'),
  }
}

export function getMergedSolarData(sanityDoc: any, lang: 'es' | 'en' = 'en'): SolarPageData {
  const fallback = lang === 'en' ? solarDataEn : solarDataEs
  if (!sanityDoc) return fallback

  const valStr = (val: any, fb: string = '') => pickStr(val, fb, lang)
  const valArr = (val: any, fb: string[] = []) => pickArr(val, fb, lang)
  const en = lang === 'en'

  const heroDoc = sanityDoc.hero || {}

  // The Merchant of Record solution was retired: ignore any stale CMS entry for it.
  const cmsSolutions: any[] = (Array.isArray(sanityDoc.solutions) ? sanityDoc.solutions : []).filter(
    (s: any) => !(s?.capabilityTags || []).some((t: string) => /^(MoR|DDP)$/i.test(String(t)))
  )

  return {
    lang,
    meta: {
      title: valStr(sanityDoc.seoAndSocial?.metaTitle, fallback.meta.title),
      description: valStr(sanityDoc.seoAndSocial?.metaDescription, fallback.meta.description),
    },
    hero: {
      tags: valArr(sanityDoc.categoryTags, fallback.hero.tags),
      headline: valStr(heroDoc.headline, fallback.hero.headline).replace(
        /(?<!legal and )operating arm/i,
        'legal and operating arm'
      ),
      subheadline: valStr(heroDoc.subheadline, fallback.hero.subheadline),
      statNumber: valStr(heroDoc.statNumber, fallback.hero.statNumber || '18+'),
      statLabel: valStr(heroDoc.statLabel, fallback.hero.statLabel || 'Years of operation in Colombia · Since 2006'),
      manufacturerKeepsTitle: valStr(heroDoc.manufacturerKeepsTitle, en ? 'The Manufacturer Keeps' : 'El Fabricante Conserva'),
      manufacturerKeeps: valArr(heroDoc.manufacturerKeeps, fallback.hero.manufacturerKeeps),
      letProAssumesTitle: valStr(heroDoc.letProAssumesTitle, en ? 'LET PRO Assumes' : 'LET PRO Asume'),
      letProAssumes: valArr(heroDoc.letProAssumes, fallback.hero.letProAssumes),
      primaryCta: {
        label: valStr(heroDoc.primaryCtaLabel, fallback.hero.primaryCta.label),
        href: valStr(heroDoc.primaryCtaHref, fallback.hero.primaryCta.href),
      },
      secondaryCta: {
        label: valStr(heroDoc.secondaryCtaLabel, fallback.hero.secondaryCta.label),
        href: valStr(heroDoc.secondaryCtaHref, fallback.hero.secondaryCta.href),
      },
      backgroundImage: heroDoc.backgroundImage
        ? typeof heroDoc.backgroundImage === 'string'
          ? heroDoc.backgroundImage
          : urlForImage(heroDoc.backgroundImage)?.url() || fallback.hero.backgroundImage
        : fallback.hero.backgroundImage,
      trustBadges:
        Array.isArray(heroDoc.trustBadges) && heroDoc.trustBadges.length > 0
          ? heroDoc.trustBadges.map((b: any, idx: number) => ({
              title: valStr(b.title, fallback.hero.trustBadges[idx]?.title || ''),
              description: valStr(b.description, fallback.hero.trustBadges[idx]?.description || ''),
            }))
          : fallback.hero.trustBadges,
    },
    solutionsTitle: valStr(
      sanityDoc.solutionsTitle,
      en
        ? 'Each addresses a specific manufacturer challenge, not an isolated service.'
        : 'Cada una responde a una situación concreta del fabricante, no a un servicio aislado.'
    ),
    solutionsIntro: retire(
      valStr(sanityDoc.solutionsIntro, fallback.solutionsIntro),
      /certificate to sales|certificado a la venta/i,
      fallback.solutionsIntro
    ),
    solutions:
      cmsSolutions.length > 0 &&
      !(en && cmsSolutions.some((s: any) => looksSpanish(typeof s?.title === 'object' ? s.title?.en || s.title?.es : s?.title)))
        ? cmsSolutions.map((s: any, idx: number) => {
            // Short CMS strings (badges, footnotes) can slip past looksSpanish: in English mode,
            // any value identical to the Spanish source copy falls back to the English copy.
            const es = solarDataEs.solutions[idx]
            const sol = (key: 'badge' | 'title' | 'whenApplies' | 'industryApplication' | 'footnote') => {
              const raw = s?.[key]
              const fb = fallback.solutions[idx]?.[key] || ''
              if (en && typeof raw === 'string' && es && raw.trim() === String(es[key] || '').trim()) return fb
              return raw
            }
            return {
            slug: fallback.solutions[idx]?.slug || SOLUTION_SLUGS[idx] || `solution-${idx + 1}`,
            number: fallback.solutions[idx]?.number || `0${idx + 1}`,
            badge: valStr(sol('badge'), fallback.solutions[idx]?.badge || ''),
            title: retire(
              valStr(sol('title'), fallback.solutions[idx]?.title || ''),
              /^(Manufacturer-Owned Equipment|Equipos propios en sede)/i,
              fallback.solutions[idx]?.title || ''
            ),
            whenApplies: valStr(sol('whenApplies'), fallback.solutions[idx]?.whenApplies || ''),
            industryApplication: valStr(sol('industryApplication'), fallback.solutions[idx]?.industryApplication || ''),
            capabilityTags: (s.capabilityTags || fallback.solutions[idx]?.capabilityTags || []).map((t: string) =>
              String(t).toUpperCase() === 'PILOT' ? 'PROTOTYPE' : t
            ),
            footnote: s.footnote ? valStr(sol('footnote'), fallback.solutions[idx]?.footnote || '') : fallback.solutions[idx]?.footnote,
            detail: fallback.solutions[idx]?.detail,
          }
          })
        : fallback.solutions,
    customSolutionCard: {
      title: valStr(sanityDoc.customSolutionCard?.title, fallback.customSolutionCard.title),
      description: valStr(sanityDoc.customSolutionCard?.description, fallback.customSolutionCard.description),
      badge: valStr(sanityDoc.customSolutionCard?.badge, fallback.customSolutionCard.badge),
      ctaText: valStr(sanityDoc.customSolutionCard?.ctaText, fallback.customSolutionCard.ctaText),
      ctaHref: valStr(sanityDoc.customSolutionCard?.ctaHref, fallback.customSolutionCard.ctaHref),
    },
    featuredSolutionFlow: {
      title: valStr(sanityDoc.featuredSolutionFlow?.title, fallback.featuredSolutionFlow.title),
      subheadline: valStr(sanityDoc.featuredSolutionFlow?.subheadline, fallback.featuredSolutionFlow.subheadline),
      steps:
        Array.isArray(sanityDoc.featuredSolutionFlow?.steps) && sanityDoc.featuredSolutionFlow.steps.length > 0
          ? sanityDoc.featuredSolutionFlow.steps.map((st: any, idx: number) => ({
              stepNumber: st.stepNumber || fallback.featuredSolutionFlow.steps[idx]?.stepNumber || `0${idx + 1}`,
              title: valStr(st.title, fallback.featuredSolutionFlow.steps[idx]?.title || ''),
              description: valStr(st.description, fallback.featuredSolutionFlow.steps[idx]?.description || ''),
            }))
          : fallback.featuredSolutionFlow.steps,
      callout: {
        title: valStr(
          sanityDoc.featuredSolutionFlow?.dianCommitmentCallout?.title ||
            sanityDoc.featuredSolutionFlow?.callout?.title,
          fallback.featuredSolutionFlow.callout.title
        ),
        description: valStr(
          sanityDoc.featuredSolutionFlow?.dianCommitmentCallout?.description ||
            sanityDoc.featuredSolutionFlow?.callout?.description,
          fallback.featuredSolutionFlow.callout.description
        ),
      },
    },
    // CMS capabilities are used only when they match the current 8-component set
    // (the retired XDOCK / UNIT entries are ignored so stale CMS data never resurfaces).
    operationalCapabilities:
      Array.isArray(sanityDoc.operationalCapabilities) &&
      sanityDoc.operationalCapabilities.length === fallback.operationalCapabilities.length &&
      !sanityDoc.operationalCapabilities.some((c: any) => /^(XDOCK|UNIT)$/i.test(String(c?.code || '').trim()))
        ? sanityDoc.operationalCapabilities.map((c: any, idx: number) => ({
            code: fallback.operationalCapabilities[idx]?.code || c.code || '',
            title: valStr(c.title, fallback.operationalCapabilities[idx]?.title || ''),
            description: valStr(c.description, fallback.operationalCapabilities[idx]?.description || ''),
          }))
        : fallback.operationalCapabilities,
    regulation: {
      title: valStr(sanityDoc.regulationSection?.title, fallback.regulation.title),
      description: retire(
        valStr(sanityDoc.regulationSection?.description, fallback.regulation.description),
        /battery controllers|controladores de baterías/i,
        fallback.regulation.description
      ),
      checklistTitle: valStr(sanityDoc.regulationSection?.checklistTitle, fallback.regulation.checklistTitle),
      checklistItems: valArr(sanityDoc.regulationSection?.checklistItems, fallback.regulation.checklistItems),
    },
    caseStudy: {
      badge: valStr(sanityDoc.caseStudy?.badge, fallback.caseStudy.badge),
      title: valStr(sanityDoc.caseStudy?.title, fallback.caseStudy.title),
      problemDescription: valStr(sanityDoc.caseStudy?.problemDescription, fallback.caseStudy.problemDescription),
      solutionDescription: valStr(sanityDoc.caseStudy?.solutionDescription, fallback.caseStudy.solutionDescription),
      metrics:
        Array.isArray(sanityDoc.caseStudy?.metrics) && sanityDoc.caseStudy.metrics.length > 0
          ? sanityDoc.caseStudy.metrics.map((m: any, idx: number) => ({
              value: m.value || fallback.caseStudy.metrics[idx]?.value || '[X]',
              label: valStr(m.label, fallback.caseStudy.metrics[idx]?.label || ''),
            }))
          : fallback.caseStudy.metrics,
    },
    otherIndustries: fallback.otherIndustries,
    legalDisclaimer: fallback.legalDisclaimer,
    images: resolveSectionImages(sanityDoc.sectionImages, fallback.images),
  }
}

