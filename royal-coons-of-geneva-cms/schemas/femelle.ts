import { defineType, defineField } from 'sanity';

export const femelleSchema = defineType({
  name: 'femelle',
  title: 'Femelle',
  type: 'document',
  fields: [
    defineField({
      name: 'nom',
      title: 'Nom',
      type: 'string',
      validation: (Rule) => Rule.required().max(100),
    }),
    defineField({
      name: 'couleur',
      title: 'Couleur',
      type: 'string',
      validation: (Rule) => Rule.required().max(50),
    }),
    defineField({
      name: 'dateNaissance',
      title: 'Date de naissance',
      type: 'date',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required().max(500),
    }),
    defineField({
      name: 'tests',
      title: 'Tests de santé',
      type: 'object',
      fields: [
        defineField({
          name: 'HCM',
          title: 'HCM',
          type: 'boolean',
          initialValue: false,
        }),
        defineField({
          name: 'PKD',
          title: 'PKD',
          type: 'boolean',
          initialValue: false,
        }),
        defineField({
          name: 'SMA',
          title: 'SMA',
          type: 'boolean',
          initialValue: false,
        }),
      ],
    }),
    defineField({
      name: 'pedigree',
      title: 'Pedigree',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'achievements',
      title: 'Récompenses',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'photos',
      title: 'Photos',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'photo',
          title: 'Photo',
          fields: [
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
              initialValue: 'drive'
            },
            {
              name: 'image',
              title: 'Image (Upload)',
              type: 'image',
              options: {
                hotspot: true,
              },
              hidden: ({ parent }) => parent?.imageType !== 'upload',
              fields: [
                {
                  name: 'alt',
                  title: 'Texte alternatif',
                  type: 'string',
                },
              ],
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
            },
          ],
          preview: {
            select: {
              title: 'imageAlt',
              subtitle: 'imageType',
              media: 'image'
            },
            prepare(selection) {
              const { title, subtitle, media } = selection;
              return {
                title: title || 'Photo',
                subtitle: subtitle === 'drive' ? 'Google Drive' : 'Upload',
                media: media,
              };
            },
          },
        },
      ],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'portees',
      title: 'Portées',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [{ type: 'litter' }],
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: 'nom',
      subtitle: 'couleur',
      media: 'photos.0',
    },
    prepare(selection) {
      const { title, subtitle, media } = selection;
      return {
        title: title || 'Sans nom',
        subtitle: subtitle || 'Pas de couleur',
        media: media,
      };
    },
  },
});
