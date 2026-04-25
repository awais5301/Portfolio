import { Metadata } from 'next'
import { profileConfig } from '@/lib/profile-config'

export const siteConfig = {
  name: `${profileConfig.name} Portfolio`,
  description: profileConfig.metadata.description,
  url: profileConfig.metadata.url,
  ogImage: profileConfig.metadata.ogImage,
  links: {
    github: profileConfig.socialLinks.github,
  },
}

export const defaultMetadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  authors: [{ name: profileConfig.name }],
  creator: profileConfig.name,
  metadataBase: new URL(siteConfig.url),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
    creator: `@${profileConfig.socialLinks.github.split('/').pop()}`,
  },
  icons: {
    icon: '/images/logo.png',
    shortcut: '/images/logo.png',
  },
  manifest: '/site.webmanifest',
}
