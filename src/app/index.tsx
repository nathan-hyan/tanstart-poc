import { createFileRoute } from "@tanstack/react-router";
import Container from "@/app/_components/container";
import { HeroPost } from "@/app/_components/hero-post";
import { Intro } from "@/app/_components/intro";
import { MoreStories } from "@/app/_components/more-stories";
import { getAllPosts } from "@/lib/api";

export const Route = createFileRoute("/")({
  component: Home,
  loader: () => {
    const allPosts = getAllPosts();
    return {
      allPosts,
      heroPost: allPosts[0] || null,
      morePosts: allPosts.slice(1),
    };
  },
});

function Home() {
  const { heroPost, morePosts } = Route.useLoaderData();

  return (
    <main>
      <Container>
        <Intro />
        {heroPost && (
          <HeroPost
            title={heroPost.title}
            coverImage={heroPost.coverImage}
            date={heroPost.date}
            author={heroPost.author}
            slug={heroPost.slug}
            excerpt={heroPost.excerpt}
          />
        )}
        {morePosts.length > 0 && <MoreStories posts={morePosts} />}
      </Container>
    </main>
  );
}
