import Blog3ColumnContent from "@/components/blog/Blog3ColumnContent";
import Breadcrumb from "@/components/breadcrumb/Breadcrumb";
import LayoutV1 from "@/components/layouts/LayoutV1";
import ThemeLight from "@/components/switcher/ThemeLight";
import { getClient } from "@/lib/apollo";
import { GET_BLOG_POSTS } from "@/graphql/blog";
import type { BlogCardData } from "@/components/blog/SingleBlog3Column";

export const metadata = {
  title: "Blog - Creative Line",
};

export const revalidate = 300; // revalida a listagem de 5 em 5 minutos

const ITEMS_PER_PAGE = 6;
const MAX_POSTS = 100; // quantos posts no máximo vamos buscar ao WP

type BlogPostsResponse = {
  posts?: {
    nodes?: {
      id: string;
      slug: string;
      title: string;
      date?: string | null;
      featuredImage?: {
        node?: {
          sourceUrl?: string | null;
          altText?: string | null;
          mediaDetails?: {
            width?: number | null;
            height?: number | null;
          } | null;
        } | null;
      } | null;
      author?: {
        node?: {
          name?: string | null;
        } | null;
      } | null;
    }[] | null;
  } | null;
};

type PageProps = {
  searchParams?: {
    page?: string;
  };
};

const Blog3ColumnLightPage = async ({ searchParams }: PageProps) => {
  const client = getClient();

  const page = Number(searchParams?.page) || 1;

  // 1) Ir buscar até MAX_POSTS posts ao WordPress
  const { data } = await client.query<BlogPostsResponse>({
    query: GET_BLOG_POSTS,
    variables: { first: MAX_POSTS },
  });

  const nodes = data.posts?.nodes || [];
  const totalPosts = nodes.length;
  const totalPages =
    totalPosts > 0 ? Math.ceil(totalPosts / ITEMS_PER_PAGE) : 1;

  // Garantir que a página não passa dos limites
  const safePage = page < 1 ? 1 : page > totalPages ? totalPages : page;

  // 2) Slicing dos posts para a página actual
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const pageNodes = nodes.slice(startIndex, endIndex);

  // 3) Mapear para o formato que o Blog3ColumnContent espera (BlogCardData)
  const posts: BlogCardData[] = pageNodes.map((post) => ({
    id: post.id,
    slug: post.slug,
    title: post.title,
    date: post.date || undefined,
    author: post.author?.node?.name || undefined,
    featuredImageUrl: post.featuredImage?.node?.sourceUrl || undefined,
  }));

  return (
    <LayoutV1>
      <Breadcrumb title="Blog" breadCrumb="blog" />
      <Blog3ColumnContent
        sectionClass="default-padding-bottom"
        posts={posts}
        totalPages={totalPages}
        currentPage={safePage}
      />
      <ThemeLight />
    </LayoutV1>
  );
};

export default Blog3ColumnLightPage;
