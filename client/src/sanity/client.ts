import { createClient } from "next-sanity";
import imageUrlBuilder from '@sanity/image-url'

//Tells Next.js which Sanity project to fetch data from
export const client = createClient({
    projectId: "s35hyoqy",
    dataset: "production",
    apiVersion: "2026-05-13",
    useCdn: true,
});

const builder = imageUrlBuilder(client)

export function urlFor(source: any) {
  return builder.image(source)
}