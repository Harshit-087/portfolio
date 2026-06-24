import { PortableText, type SanityDocument } from "next-sanity";
import { createImageUrlBuilder, type SanityImageSource } from "@sanity/image-url";
import { client } from "@/sanity/client";
<<<<<<< HEAD
import Link from "next/link";
=======
import TransitionLink from "@/components/layout/TransitionLink";
>>>>>>> feature/skills-ui

const POST_QUERY = `*[_type == "post" && slug.current == $slug][0]`;

const { projectId, dataset } = client.config();
const urlFor = (source: SanityImageSource) =>
<<<<<<< HEAD
    projectId && dataset
        ? createImageUrlBuilder({ projectId, dataset }).image(source)
        : null;
=======
  projectId && dataset
    ? createImageUrlBuilder({ projectId, dataset }).image(source)
    : null;
>>>>>>> feature/skills-ui

const options = { next: { revalidate: 30 } };

export default async function PostPage({
<<<<<<< HEAD
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const post = await client.fetch<SanityDocument>(POST_QUERY, await params, options);
    const postImageUrl = post.image
        ? urlFor(post.image)?.width(550).height(310).url()
        : null;

    return (
        <main className="container mx-auto min-h-screen max-w-3xl p-8 flex flex-col gap-4">
            <Link href="/" className="hover:underline">
                ← Back to posts
            </Link>
            {postImageUrl && (
                <img
                    src={postImageUrl}
                    alt={post.title}
                    className="aspect-video rounded-xl"
                    width="550"
                    height="310"
                />
            )}
            <h1 className="text-4xl font-bold mb-8">{post.title}</h1>
            <div className="prose">
                <p>Published: {new Date(post.publishedAt).toLocaleDateString()}</p>
                {Array.isArray(post.body) && <PortableText value={post.body} />}
            </div>
        </main>
    );
}
=======
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const post = await client.fetch<SanityDocument>(POST_QUERY, await params, options);
  const postImageUrl = post?.image
    ? urlFor(post.image)?.width(550).height(310).url()
    : null;

  if (!post) {
    return (
      <main className="container mx-auto flex min-h-[60vh] max-w-3xl flex-col justify-center gap-4 p-8 pt-28">
        <TransitionLink href="/" className="hover:underline">
          ← Back home
        </TransitionLink>
        <h1 className="text-4xl font-bold">Post not found</h1>
      </main>
    );
  }

  return (
    <main className="container mx-auto flex min-h-screen max-w-3xl flex-col gap-4 p-8 pt-28">
      <TransitionLink href="/" className="hover:underline">
        ← Back home
      </TransitionLink>
      {postImageUrl && (
        <img
          src={postImageUrl}
          alt={post.title}
          className="aspect-video rounded-xl"
          width="550"
          height="310"
        />
      )}
      <h1 className="mb-8 text-4xl font-bold">{post.title}</h1>
      <div className="prose prose-invert">
        <p>Published: {new Date(post.publishedAt).toLocaleDateString()}</p>
        {Array.isArray(post.body) && <PortableText value={post.body} />}
      </div>
    </main>
  );
}
>>>>>>> feature/skills-ui
