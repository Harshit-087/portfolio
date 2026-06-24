import { client } from "@/sanity/client";

export const PORTFOLIO_QUERY = `{
  "profile": *[_type == "profile"][1],
  "projects": *[_type == "project"] | order(_createdAt desc){
    ...,
    "imageUrl": imageUrl
  },
  "skills": *[_type == "skill"] | order(title asc)
}`;

export async function fetchPortfolioData() {
  return client.fetch(PORTFOLIO_QUERY);
}
