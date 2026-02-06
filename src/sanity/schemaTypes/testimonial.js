import { defineField, defineType } from 'sanity'

export default defineType({
    name: 'testimonial',
    title: 'Testimonial',
    type: 'document',
    fields: [
        defineField({
            name: 'author',
            title: 'Author Name',
            type: 'string',
        }),
        defineField({
            name: 'role',
            title: 'Role / Context',
            description: 'e.g. "Honeymooner", "Family Trip", "Solo Traveler"',
            type: 'string',
        }),
        defineField({
            name: 'image',
            title: 'Author Image',
            type: 'image',
            options: {
                hotspot: true,
            },
        }),
        defineField({
            name: 'content',
            title: 'Content',
            type: 'text',
            rows: 4,
        }),
        defineField({
            name: 'rating',
            title: 'Rating (1-5)',
            type: 'number',
            initialValue: 5,
            validation: (Rule) => Rule.min(1).max(5),
        }),
    ],
    preview: {
        select: {
            title: 'author',
            subtitle: 'role',
            media: 'image',
        },
    },
})
