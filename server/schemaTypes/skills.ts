import { defineField, defineType } from 'sanity'

export const skills = defineType({
    name: 'skill',
    title: 'Skill',
    type: 'document',
    fields: [
        defineField({ name: 'title', type: 'string', title: 'Skill Name' }),
        defineField({ name: 'icon', type: 'image', title: 'Icon' }),
        defineField({
            name: 'category',
            type: 'string',
<<<<<<< HEAD
            options: { list: ['Frontend', 'Backend', 'Tools', 'DevOps'] }
=======
            options: { list: ['Frontend', 'Backend', 'Tools', 'DevOps','Machine learning','query Language','API'] }
>>>>>>> feature/skills-ui
        }),
    ],
})