import { defineType, defineField } from 'sanity';

export const kittenSchema = defineType({
  name: 'kitten',
  title: 'Kitten',
  type: 'document',
  fields: [
    defineField({
      name: 'nom',
      title: 'Nom',
      type: 'string',
      validation: (Rule) => Rule.required().max(100),
    }),
    defineField({
      name: 'sexe',
      title: 'Sexe',
      type: 'string',
      options: {
        list: [
          { title: 'Mâle', value: 'Mâle' },
          { title: 'Femelle', value: 'Femelle' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'dateNaissance',
      title: 'Date de naissance',
      type: 'date',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'couleur',
      title: 'Couleur',
      type: 'string',
      validation: (Rule) => Rule.required().max(50),
    }),
    defineField({
      name: 'statut',
      title: 'Statut',
      type: 'string',
      options: {
        list: [
          { title: 'Disponible', value: 'Disponible' },
          { title: 'Réservé', value: 'Réservé' },
          { title: 'Adopté', value: 'Adopté' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'prix',
      title: 'Prix (CHF)',
      type: 'number',
      validation: (Rule) => Rule.required().min(0),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required().max(500),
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
      name: 'parents',
      title: 'Parents',
      type: 'object',
      fields: [
        defineField({
          name: 'mere',
          title: 'Mère',
          type: 'reference',
          to: [{ type: 'femelle' }],
        }),
        defineField({
          name: 'pere',
          title: 'Père',
          type: 'reference',
          to: [{ type: 'male' }],
        }),
      ],
    }),
    defineField({
      name: 'portee',
      title: 'Portée',
      type: 'reference',
      to: [{ type: 'litter' }],
    }),
  ],
  preview: {
    select: {
      title: 'nom',
      subtitle: 'statut',
      media: 'photos.0',
    },
    prepare(selection) {
      const { title, subtitle, media } = selection;
      return {
        title: title || 'Sans nom',
        subtitle: subtitle || 'Pas de statut',
        media: media,
      };
    },
  },
});
