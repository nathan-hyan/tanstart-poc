import { createFileRoute } from "@tanstack/react-router";
import { getPostBySlug } from "@/lib/api";
import { CMS_NAME } from "@/lib/constants";
import markdownToHtml from "@/lib/markdownToHtml";
import Alert from "@/app/_components/alert";
import Container from "@/app/_components/container";
import Header from "@/app/_components/header";
import { PostBody } from "@/app/_components/post-body";
import { PostHeader } from "@/app/_components/post-header";

export const Route = createFileRoute("/posts/$slug")({
  component: Post,
  loader: ({ params }) => {
    const post = getPostBySlug(params.slug);
    
    if (!post) {
      throw new Error("Post not found");
    }
    
    return {
      post,
      content: post.content || "",
    };
  },
});

function Post() {
  const { post, content } = Route.useLoaderData();

  return (
    <main>
      <Alert preview={post.preview} />
      <Container>
        <Header />
        <article className="mb-32">
          <PostHeader
            title={post.title}
            coverImage={post.coverImage}
            date={post.date}
            author={post.author}
          />
          <PostBody content={content} />
        </article>
      </Container>
    </main>
  );
}
