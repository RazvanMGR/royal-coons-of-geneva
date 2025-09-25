import { defineType, defineField } from 'sanity';

export const litterSchema = defineType({
  name: 'litter',
  title: 'Litter',
  type: 'document',
  fields: [
    defineField({
      name: 'nom',
      title: 'Nom de la portée',
      type: 'string',
      validation: (Rule) => Rule.required().max(100),
    }),
    defineField({
      name: 'dateNaissance',
      title: 'Date de naissance',
      type: 'date',
      validation: (Rule) => Rule.required(),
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
      name: 'chatons',
      title: 'Chatons',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [{ type: 'kitten' }],
        },
      ],
    }),
    defineField({
      name: 'photos',
      title: 'Photos',
      type: 'array',
      of: [
        {
          type: 'image',
          options: {
            hotspot: true,
          },
          fields: [
            {
              name: 'alt',
              title: 'Texte alternatif',
              type: 'string',
            },
          ],
        },
      ],
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'statut',
      title: 'Statut',
      type: 'string',
      options: {
        list: [
          { title: 'Active', value: 'active' },
          { title: 'Completed', value: 'completed' },
          { title: 'Archived', value: 'archived' },
        ],
        layout: 'radio',
      },
      initialValue: 'active',
    }),
  ],
  preview: {
    select: {
      title: 'nom',
      subtitle: 'dateNaissance',
      media: 'photos.0',
    },
    prepare(selection) {
      const { title, subtitle, media } = selection;
      return {
        title: title || 'Sans nom',
        subtitle: subtitle ? new Date(subtitle).toLocaleDateString('fr-FR') : 'Pas de date',
        media: media,
      };
    },
  },
});
