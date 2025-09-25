import { defineType, defineField } from 'sanity';

export const litterSchema = defineType({
  name: 'litter',
  title: 'Litter',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Litter Name',
      type: 'string',
      validation: (Rule) => Rule.required().max(100),
    }),
    defineField({
      name: 'birthDate',
      title: 'Birth Date',
      type: 'date',
      validation: (Rule) => Rule.required(),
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
      name: 'kittens',
      title: 'Kittens',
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
              title: 'Alt Text',
              type: 'string',
            },
            {
              name: 'caption',
              title: 'Caption',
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
      name: 'status',
      title: 'Status',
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
      title: 'name',
      subtitle: 'birthDate',
      media: 'photos.0',
    },
    prepare(selection) {
      const { title, subtitle, media } = selection;
      return {
        title: title || 'Untitled',
        subtitle: subtitle ? new Date(subtitle).toLocaleDateString() : 'No date',
        media: media,
      };
    },
  },
});
