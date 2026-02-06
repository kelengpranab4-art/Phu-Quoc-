import { createClient } from 'next-sanity'

import { apiVersion, dataset, projectId, useCdn } from '../env'

export const client = projectId
    ? createClient({
        projectId,
        dataset,
        apiVersion,
        useCdn,
        perspective: 'published',
    })
    : null

import imageUrlBuilder from '@sanity/image-url'

const builder = projectId ? imageUrlBuilder({ projectId, dataset: dataset || 'production' }) : null

export function urlFor(source) {
    if (!builder || !source) return null;
    return builder.image(source)
}
