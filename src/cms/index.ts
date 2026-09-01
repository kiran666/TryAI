export type CmsMessage = {
  slug: string
  title: string
  content: string
}

export const defaultCmsContent: CmsMessage[] = [
  {
    slug: 'home-hero',
    title: 'Foundation for your next chapter',
    content: 'Punadhi connects buyers with trusted homes and gives property owners a secure way to list their property for admin review, payment verification, and approval.',
  },
  {
    slug: 'listing-cta',
    title: 'View your future home',
    content: 'Browse verified listings and discover opportunities in your preferred area.',
  },
  {
    slug: 'seller-cta',
    title: 'Post your property',
    content: 'Submit property details for review, payment verification, and admin approval.',
  },
]
