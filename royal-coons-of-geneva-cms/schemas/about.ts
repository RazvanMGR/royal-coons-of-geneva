import { defineType } from 'sanity';

export const about = defineType({
  name: 'about',
  title: 'À propos de l\'élevage',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Titre principal',
      type: 'string',
      validation: (Rule) => Rule.required().max(100),
      initialValue: 'À propos de l\'élevage'
    },
    {
      name: 'subtitle',
      title: 'Sous-titre',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required().max(200),
      initialValue: 'Situé au cœur de Genève, notre élevage familial se consacre à la préservation et à l\'amélioration de la race Maine Coon avec passion et expertise.'
    },
    {
      name: 'sections',
      title: 'Sections',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'section',
          title: 'Section',
          fields: [
            {
              name: 'title',
              title: 'Titre de la section',
              type: 'string',
              validation: (Rule) => Rule.required().max(100)
            },
            {
              name: 'content',
              title: 'Contenu',
              type: 'text',
              rows: 4,
              validation: (Rule) => Rule.required()
            },
            {
              name: 'imageType',
              title: 'Type d\'image',
              type: 'string',
              options: {
                list: [
                  { title: 'Upload d\'image', value: 'upload' },
                  { title: 'Lien Google Drive', value: 'drive' }
                ]
              },
              initialValue: 'upload'
            },
            {
              name: 'image',
              title: 'Image (Upload)',
              type: 'image',
              options: {
                hotspot: true
              },
              hidden: ({ parent }) => parent?.imageType !== 'upload',
              fields: [
                {
                  name: 'alt',
                  title: 'Texte alternatif',
                  type: 'string',
                  validation: (Rule) => Rule.required()
                }
              ]
            },
            {
              name: 'imageUrl',
              title: 'Lien Google Drive',
              type: 'url',
              hidden: ({ parent }) => parent?.imageType !== 'drive',
              validation: (Rule) => Rule.custom((value, context) => {
                if (context.parent?.imageType === 'drive' && !value) {
                  return 'Le lien Google Drive est requis quand le type est "Lien Google Drive"'
                }
                if (value && !value.includes('drive.google.com')) {
                  return 'Veuillez utiliser un lien Google Drive valide'
                }
                return true
              })
            },
            {
              name: 'imageAlt',
              title: 'Texte alternatif (Google Drive)',
              type: 'string',
              hidden: ({ parent }) => parent?.imageType !== 'drive',
              validation: (Rule) => Rule.custom((value, context) => {
                if (context.parent?.imageType === 'drive' && !value) {
                  return 'Le texte alternatif est requis'
                }
                return true
              })
            }
          ],
          preview: {
            select: {
              title: 'title',
              subtitle: 'content',
              media: 'image'
            }
          }
        }
      ],
      validation: (Rule) => Rule.required().min(1)
    }
  ],
  preview: {
    select: {
      title: 'title'
    }
  }
});

