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
              name: 'image',
              title: 'Image',
              type: 'image',
              options: {
                hotspot: true
              },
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
              name: 'imagePosition',
              title: 'Position de l\'image',
              type: 'string',
              options: {
                list: [
                  { title: 'Gauche', value: 'left' },
                  { title: 'Droite', value: 'right' }
                ]
              },
              initialValue: 'left'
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
    },
    {
      name: 'values',
      title: 'Nos valeurs',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'value',
          title: 'Valeur',
          fields: [
            {
              name: 'title',
              title: 'Titre',
              type: 'string',
              validation: (Rule) => Rule.required().max(50)
            },
            {
              name: 'description',
              title: 'Description',
              type: 'text',
              rows: 2,
              validation: (Rule) => Rule.required()
            },
            {
              name: 'icon',
              title: 'Icône',
              type: 'string',
              options: {
                list: [
                  { title: 'Cœur', value: 'heart' },
                  { title: 'Étoile', value: 'star' },
                  { title: 'Bouclier', value: 'shield' },
                  { title: 'Main', value: 'hand' }
                ]
              }
            }
          ],
          preview: {
            select: {
              title: 'title',
              subtitle: 'description'
            }
          }
        }
      ]
    },
    {
      name: 'stats',
      title: 'Statistiques',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'stat',
          title: 'Statistique',
          fields: [
            {
              name: 'number',
              title: 'Nombre',
              type: 'string',
              validation: (Rule) => Rule.required()
            },
            {
              name: 'label',
              title: 'Label',
              type: 'string',
              validation: (Rule) => Rule.required().max(50)
            }
          ],
          preview: {
            select: {
              title: 'number',
              subtitle: 'label'
            }
          }
        }
      ]
    }
  ],
  preview: {
    select: {
      title: 'title'
    }
  }
});

