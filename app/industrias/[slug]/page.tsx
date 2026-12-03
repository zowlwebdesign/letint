import type { Metadata } from 'next'
import { notFound, permanentRedirect } from 'next/navigation'
import { client } from '../../../sanity/lib/client'
import {
  INDUSTRY_PAGE_QUERY,
  SITE_SETTINGS_QUERY,
  ALL_INDUSTRIES_QUERY,
} from '../../../sanity/lib/queries'
import { urlForImage } from '../../../sanity/lib/image'
import { getMergedSolarData, solarDataEn, problemDataEn, letUnitsEn } from '../../../lib/solar-data'
import { looksSpanish } from '../../../lib/english-guard'

import Navbar from '../../../components/Navbar'
import Footer from '../../../components/Footer'
import IndustryHero from '../../../components/industries/IndustryHero'
import SolutionsSection from '../../../components/industries/SolutionsSection'
import WarrantyCycleTimeline from '../../../components/industries/WarrantyCycleTimeline'
import CapabilitiesGrid from '../../../components/industries/CapabilitiesGrid'
import RegulationRetie from '../../../components/industries/RegulationRetie'
import ReferenceCaseMetrics from '../../../components/industries/ReferenceCaseMetrics'
import SolarContactForm from '../../../components/industries/SolarContactForm'
import SolarProblems from '../../../components/industries/SolarProblems'
import LetUnits from '../../../components/industries/LetUnits'

export const revalidate = 60

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  try {
    const industries = await client.fetch(ALL_INDUSTRIES_QUERY)
    if (Array.isArray(industries) && industries.length > 0) {
      return industries
        .filter((ind: any) => ind?.slug?.current && ind.slug.current !== 'energia-solar')
        .map((ind: any) => ({ slug: ind.slug.current }))
    }
  } catch (e) {
    // Graceful fallback
  }
  return []
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  if (slug === 'energia-solar') {
    permanentRedirect('/industries/solar-energy')
  }

  let industryDoc: any = null
  let siteSettings: any = null

  try {
    const [doc, settings] = await Promise.all([
      client.fetch(INDUSTRY_PAGE_QUERY, { slug }),
      client.fetch(SITE_SETTINGS_QUERY),
    ])
    industryDoc = doc
    siteSettings = settings
  } catch (e) {
    // Graceful fallback
  }

  if (!industryDoc && slug !== 'energia-solar') {
    return {
      title: 'Industry not found | LET PRO',
      robots: { index: false, follow: false },
    }
  }

  const isSolar = slug === 'energia-solar'
  const fallbackTitle = isSolar
    ? solarDataEn.meta.title
    : `${industryDoc?.title || 'Industry'} in Colombia | LET PRO`
  const fallbackDescription = isSolar
    ? solarDataEn.meta.description
    : `Specialized solutions for manufacturers and brands: IOR/EOR representation, regulatory compliance, and logistics in Colombia.`

  const rawTitle = industryDoc?.seoAndSocial?.metaTitle
  const pickedTitle = typeof rawTitle === 'string' ? rawTitle : rawTitle?.en
  const title = pickedTitle && !looksSpanish(pickedTitle) ? pickedTitle : fallbackTitle

  const rawDesc = industryDoc?.seoAndSocial?.metaDescription
  const pickedDesc = typeof rawDesc === 'string' ? rawDesc : rawDesc?.en
  const description = pickedDesc && !looksSpanish(pickedDesc) ? pickedDesc : fallbackDescription

  const ogImageUrl = industryDoc?.seoAndSocial?.ogImageUrl
    ? industryDoc.seoAndSocial.ogImageUrl
    : isSolar
    ? 'https://letintl.com/images/solar/hero-bess.webp'
    : siteSettings?.ogImage
    ? urlForImage(siteSettings.ogImage)?.url()
    : 'https://letintl.com/Logo_let.webp'

  const canonicalUrl = `https://letintl.com/industrias/${slug}`

  return {
    title: { absolute: title.includes('LET') ? title : `${title} | LET Group` },
    description,
    keywords: [
      `${industryDoc?.title || 'Solar Energy'} Colombia`,
      'Importer of Record Colombia',
      'IOR Colombia',
      'Inverter Warranty Service Colombia',
      'Solar Inverter RMA Colombia',
      'Battery and BESS RMA Colombia',
      'Solar Tracker Spare Parts Colombia',
      'Solar Downtime Reduction',
      'Duty-free Re-importation Colombia',
      'WMS Last-Mile Distribution Colombia',
      'RMA Logistics Colombia',
      'FSL Forward Stock Colombia',
      'RETIE 2024 Compliance',
      'LET Group',
      'Mandate Agreement Customs Colombia',
    ],
    alternates: {
      canonical: canonicalUrl,
      languages: {
        'es-CO': canonicalUrl,
        es: canonicalUrl,
        en: canonicalUrl,
        'en-US': canonicalUrl,
        'x-default': canonicalUrl,
      },
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: 'LET Group',
      locale: 'en_US',
      alternateLocale: ['es_CO'],
      type: 'website',
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${title} — LET Group`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImageUrl],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  }
}

export default async function IndustryDynamicPage({ params }: Props) {
  const { slug } = await params
  if (slug === 'energia-solar') {
    permanentRedirect('/industries/solar-energy')
  }

  let industryDoc: any = null
  let siteSettings: any = null
  let allIndustries: any[] = []

  try {
    const [doc, settings, inds] = await Promise.all([
      client.fetch(INDUSTRY_PAGE_QUERY, { slug }),
      client.fetch(SITE_SETTINGS_QUERY),
      client.fetch(ALL_INDUSTRIES_QUERY),
    ])
    industryDoc = doc
    siteSettings = settings
    allIndustries = inds || []
  } catch (e) {
    // Graceful fallback
  }

  // If slug doesn't exist in Sanity and isn't the built-in solar vertical, 404
  if (!industryDoc && slug !== 'energia-solar') {
    notFound()
  }

  const data = getMergedSolarData(industryDoc, 'en')
  const canonicalUrl = `https://letintl.com/industrias/${slug}`
  const pageTitle =
    industryDoc?.title && !looksSpanish(industryDoc.title)
      ? industryDoc.title
      : slug === 'energia-solar'
      ? 'Solar Energy & Storage'
      : data.meta.title

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://letintl.com',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Industries',
            item: 'https://letintl.com/#industries',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: pageTitle,
            item: canonicalUrl,
          },
        ],
      },
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: data.meta.title,
        description: data.meta.description,
        inLanguage: 'en-US',
        isPartOf: {
          '@id': 'https://letintl.com/#website',
        },
        breadcrumb: {
          '@id': `${canonicalUrl}#breadcrumb`,
        },
        about: { '@id': `${canonicalUrl}#service-rma` },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: `https://letintl.com${data.images.warranty.src}`,
          caption: data.images.warranty.alt,
        },
      },
      {
        '@type': 'Service',
        '@id': `${canonicalUrl}#service-rma`,
        name: `Solar Warranty & RMA Management in Colombia — ${pageTitle}`,
        serviceType: 'After-sales RMA, warranty fulfillment and reverse logistics',
        description:
          'End-to-end RMA for solar inverters, storage batteries and solar trackers: swap-ready stock, collection, temporary export, duty-free re-importation when applicable, WMS with serial inventory and last-mile distribution.',
        provider: { '@id': 'https://letintl.com/#organization' },
        areaServed: { '@type': 'Country', name: 'Colombia' },
        audience: {
          '@type': 'BusinessAudience',
          audienceType: 'Solar PV, inverter, battery and tracker manufacturers',
        },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'LET PRO solar solutions',
          itemListElement: data.solutions.map((sol) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: String(sol.title).replace(/\.$/, ''),
              description: sol.whenApplies,
            },
          })),
        },
      },
      {
        '@type': 'Service',
        '@id': `${canonicalUrl}#service-ior`,
        name: `Importer & Exporter of Record (IOR / EOR) — ${pageTitle}`,
        serviceType: 'Customs Brokerage and Foreign Trade',
        description:
          'Legal and tax representation as Importer and Exporter of Record in Colombia for compliant entry of equipment and technology under Colombian Customs regulations.',
        provider: {
          '@id': 'https://letintl.com/#organization',
        },
        areaServed: {
          '@type': 'Country',
          name: 'Colombia',
        },
      },
      {
        '@type': 'Service',
        '@id': `${canonicalUrl}#service-fsl`,
        name: `After-Sales FSL Hub, Warranty Stock and Critical Spares — ${pageTitle}`,
        serviceType: 'Reverse Logistics and FSL Custody',
        description:
          'FSL (Forward Stocking Location) contingency stock custody with serial-number traceability, swap replacement and re-export under Colombian Customs regimes.',
        provider: {
          '@id': 'https://letintl.com/#organization',
        },
        areaServed: {
          '@type': 'Country',
          name: 'Colombia',
        },
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <a href="#main-content" className="skipLink">
        Skip to main content
      </a>

      {/* Global Site Navbar with dynamic industries list */}
      <Navbar
        data={siteSettings}
        industries={allIndustries}
        variant="industry"
        activeItem={pageTitle}
        lang="en"
      />

      <main id="main-content">
        {/* Block 1: Hero & Comparative + 4 Trust Pillars */}
        <IndustryHero data={data.hero} lang="en" />

        {/* Block 2: The two problems (same copy as the LinkedIn piece) */}
        <SolarProblems data={problemDataEn} />

        {/* Block 3: Four independent solutions. 01 embeds the warranty cycle, 02 the RETIE detail. */}
        <SolutionsSection
          data={data.solutions}
          lang="en"
          title={data.solutionsTitle}
          intro={data.solutionsIntro}
          customCard={data.customSolutionCard}
          details={{
            'after-sales': (
              <WarrantyCycleTimeline
                embedded
                steps={data.featuredSolutionFlow.steps}
                lang="en"
                title={data.featuredSolutionFlow.title}
                subheadline={data.featuredSolutionFlow.subheadline}
                callout={data.featuredSolutionFlow.callout}
                image={data.images.warranty}
              />
            ),
            'regulatory-holder': <RegulationRetie embedded data={data.regulation} lang="en" />,
          }}
        />

        {/* Block 4: Building blocks shared by every solution */}
        <CapabilitiesGrid
          capabilities={data.operationalCapabilities}
          lang="en"
          image={data.images.capabilities}
        />

        {/* Block 5: Confidential reference case */}
        <ReferenceCaseMetrics
          data={data.caseStudy}
          lang="en"
          image={data.images.caseStudy}
        />

        {/* Block 6: The four LET units */}
        <LetUnits units={letUnitsEn} />

        {/* Block 7: Full B2B Contact Form */}
        <SolarContactForm
          variant="full"
          lang="en"
        />
      </main>

      {/* Global Site Footer (shared with the home page) */}
      <Footer data={siteSettings ?? {}} />
    </>
  )
}

