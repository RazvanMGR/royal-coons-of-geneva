import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { schemaTypes } from './src/schemas';

export default defineConfig({
  name: 'royal-coons-geneva',
  title: 'Royal Coons of Geneva CMS',
  projectId: process.env.SANITY_PROJECT_ID || 'your-project-id',
  dataset: process.env.SANITY_DATASET || 'production',
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.listItem()
              .title('À propos de l\'élevage')
              .child(S.document().schemaType('about')),
            S.divider(),
            S.listItem()
              .title('Femelles')
              .child(
                S.documentTypeList('femelle')
                  .title('Femelles')
                  .filter('_type == "femelle"')
              ),
            S.listItem()
              .title('Mâles')
              .child(
                S.documentTypeList('male')
                  .title('Mâles')
                  .filter('_type == "male"')
              ),
            S.listItem()
              .title('Kittens')
              .child(
                S.documentTypeList('kitten')
                  .title('Kittens')
                  .filter('_type == "kitten"')
              ),
            S.listItem()
              .title('Litters')
              .child(
                S.documentTypeList('litter')
                  .title('Litters')
                  .filter('_type == "litter"')
              ),
            S.divider(),
            S.listItem()
              .title('Actualités')
              .child(
                S.documentTypeList('actualites')
                  .title('Actualités')
                  .filter('_type == "actualites"')
              ),
          ])
    }),
    visionTool(),
  ],
  schema: {
    types: schemaTypes,
  },
});
