import { defineType, defineField } from 'sanity';

export const kittenSchema = defineType({
  name: 'kitten',
  title: 'Kitten',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (Rule) => Rule.required().max(100),
    }),
    defineField({
      name: 'sex',
      title: 'Sex',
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
      name: 'birthDate',
      title: 'Birth Date',
      type: 'date',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'color',
      title: 'Color',
      type: 'string',
      validation: (Rule) => Rule.required().max(50),
    }),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      options: {
        list: [
          { title: 'Disponible', value: 'disponible' },
          { title: 'Réservé', value: 'réservé' },
          { title: 'Adopté', value: 'adopté' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'price',
      title: 'Price (CHF)',
      type: 'number',
      validation: (Rule) => Rule.required().min(0),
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
              title: 'Alt Text',
              type: 'string',
              description: 'Important for SEO and accessibility.',
            },
            {
              name: 'caption',
              title: 'Caption',
              type: 'string',
            },
          ],
        },
      ],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required().max(500),
    }),
    defineField({
      name: 'parents',
      title: 'Parents',
      type: 'object',
      fields: [
        defineField({
          name: 'mother',
          title: 'Mother',
          type: 'reference',
          to: [{ type: 'breeder' }],
          options: {
            filter: 'sex == "Femelle"',
          },
        }),
        defineField({
          name: 'father',
          title: 'Father',
          type: 'reference',
          to: [{ type: 'breeder' }],
          options: {
            filter: 'sex == "Mâle"',
          },
        }),
      ],
    }),
    defineField({
      name: 'litter',
      title: 'Litter',
      type: 'reference',
      to: [{ type: 'litter' }],
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'status',
      media: 'photos.0',
    },
    prepare(selection) {
      const { title, subtitle, media } = selection;
      return {
        title: title || 'Untitled',
        subtitle: subtitle || 'No status',
        media: media,
      };
    },
  },
});
