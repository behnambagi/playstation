import type { Category, Product, VariantType, Media } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

type ProductArgs = {
  title: string
  slug: string
  description: string
  galleryImage: Media
  categories: Category[]
  variantTypes: VariantType[]
}

export const ps5GameData = ({
  title,
  slug,
  description,
  galleryImage,
  categories,
  variantTypes,
}: ProductArgs): RequiredDataFromCollectionSlug<'products'> => {
  return {
    title,
    slug,
    _status: 'published',
    meta: {
      title: `${title} | فروشگاه بازی`,
      description,
      image: galleryImage,
    },
    categories,
    variantTypes,
    description: {
      root: {
        children: [
          {
            children: [
              {
                detail: 0,
                format: 0,
                mode: 'normal',
                style: '',
                text: description,
                type: 'text',
                version: 1,
              },
            ],
            direction: 'rtl',
            format: '',
            indent: 0,
            type: 'paragraph',
            version: 1,
            textFormat: 0,
            textStyle: '',
          },
        ],
        direction: 'rtl',
        format: '',
        indent: 0,
        type: 'root',
        version: 1,
      },
    },
    gallery: [{ image: galleryImage }],
    priceInUSDEnabled: true,
    priceInUSD: 7000, // Default price in cents (e.g. $70)
  }
}
