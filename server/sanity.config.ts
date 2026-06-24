import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { codeInput } from '@sanity/code-input' // Import the plugin
import { schemaTypes } from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'Portfolio',

  projectId: 's35hyoqy',
  dataset: 'production',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            // Singleton: Profile
            S.listItem()
              .title('Profile')
              .id('profile')
              .child(S.document().schemaType('profile').documentId('profile')),

            // Singleton: Site Settings
            S.listItem()
              .title('Site Settings')
              .id('siteSettings')
              .child(S.document().schemaType('siteSettings').documentId('siteSettings')),

            S.divider(),

            // List the rest (Projects, Skills, etc.)
            ...S.documentTypeListItems().filter(
              (listItem) => !['profile', 'siteSettings'].includes(listItem.getId() || '')
            ),
          ]),
    }),
    visionTool(),
    codeInput(), // Add the plugin here
  ],

  schema: {
    types: schemaTypes,
  },
})