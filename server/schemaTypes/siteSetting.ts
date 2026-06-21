export default {
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    { name: 'title', title: 'Site Title', type: 'string' },
    { name: 'description', title: 'Meta Description', type: 'text' },
    { name: 'ogImage', title: 'Open Graph Image', type: 'image', description: 'Used for social media sharing' },
  ]
}