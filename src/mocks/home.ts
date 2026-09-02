export const homePageMock = {
  eyebrow: 'Foundation for your next chapter',
  heading: 'Find a home, or list your property with confidence.',
  intro:
    'Punadhi connects buyers with trusted homes and gives property owners a secure way to list their property for admin review, payment verification, and approval.',
  choices: [
    {
      label: 'For customers',
      title: 'Buy or view listings',
      description: 'Browse verified homes and property opportunities in your preferred area.',
      linkText: 'View listings →',
      to: '/real-estate',
      variant: 'default',
    },
    {
      label: 'For property owners',
      title: 'Post your property',
      description:
        'Submit your listing details and let the admin team review, verify payment, and approve it.',
      linkText: 'Post property →',
      to: '/post-property',
      variant: 'alt',
    },
  ],
  featured: {
    badge: 'Featured',
    price: '₹1,240,000',
    status: 'For Sale',
    title: 'Modern Hillside Villa',
    details: '4 Beds • 3 Baths • 2,740 sq ft',
  },
}
