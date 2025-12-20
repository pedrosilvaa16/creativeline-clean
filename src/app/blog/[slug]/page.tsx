import { notFound } from "next/navigation";
import type { Metadata } from "next";
import LayoutV1 from "@/components/layouts/LayoutV1";
import Breadcrumb from "@/components/breadcrumb/Breadcrumb";
import ThemeDark from "@/components/switcher/ThemeDark";
import DarkClass from "@/components/classes/DarkClass";
import BlogSingleContent from "@/components/blog/BlogSingleContent";
import BlogStructuredData from "@/components/blog/BlogStructuredData";

import { getClient } from "@/lib/apollo";
import { GET_BLOG_POST_BY_SLUG, GET_BLOG_POSTS } from "@/graphql/blog";

export const revalidate = 300;

/* ---------- Tipos ---------- */

type CategoryNode = {
    id: string;
    name?: string | null;
    slug?: string | null;
    uri?: string | null;
};

type TagNode = {
    id: string;
    name?: string | null;
    slug?: string | null;
};

type BlogPostResponse = {
    post?: {
        id: string;
        slug: string;
        title: string;
        date?: string | null;
        modified?: string | null;
        excerpt?: string | null;
        content?: string | null;
        featuredImage?: {
            node?: {
                sourceUrl?: string | null;
                altText?: string | null;
            } | null;
        } | null;
        author?: {
            node?: {
                name?: string | null;
                slug?: string | null;
                description?: string | null;
                avatar?: {
                    url?: string | null;
                } | null;
            } | null;
        } | null;
        categories?: {
            nodes?: CategoryNode[] | null;
        } | null;
        tags?: {
            nodes?: TagNode[] | null;
        } | null;
        seo?: {
            title?: string | null;
            metaDesc?: string | null;
            opengraphTitle?: string | null;
            opengraphDescription?: string | null;
            opengraphImage?: {
                sourceUrl?: string | null;
            } | null;
            twitterTitle?: string | null;
            twitterDescription?: string | null;
        } | null;
    } | null;
};


type BlogPostsListResponse = {
    posts?: {
        nodes?: {
            slug: string;
            title: string;
        }[] | null;
    } | null;
};

type PageParams = {
    params: Promise<{ slug: string }>;
};

/* ---------- SSG: gerar slugs ---------- */
export async function generateStaticParams() {
    const client = getClient();
    // vamos reaproveitar GET_BLOG_POSTS para obter uma lista de slugs
    const { data } = await client.query<BlogPostsListResponse>({
        query: GET_BLOG_POSTS,
        variables: { first: 50 }, // primeiros 50 artigos para pré-gerar
    });

    const nodes = data.posts?.nodes || [];
    return nodes.filter((p) => !!p.slug).map((p) => ({ slug: p.slug }));
}

/* ---------- SEO com Yoast ---------- */
export async function generateMetadata({
    params,
}: PageParams): Promise<Metadata> {
    const { slug } = await params;
    const client = getClient();

    const { data } = await client.query<BlogPostResponse>({
        query: GET_BLOG_POST_BY_SLUG,
        variables: { slug },
    });

    const post = data.post;
    if (!post) {
        return { title: "Article not found" };
    }

    const seo = post.seo || {};
    const baseTitle = post.title || "Article";
    const title = seo.title || baseTitle;

    // Use excerpt or meta description, with better fallback
    const excerpt = post.excerpt?.replace(/<[^>]*>/g, '').substring(0, 160) || '';
    const description = seo.metaDesc || excerpt || `Read ${baseTitle} on Creative Line blog`;

    const ogImage =
        seo.opengraphImage?.sourceUrl || post.featuredImage?.node?.sourceUrl || undefined;

    const baseUrl = "https://creativeline.pt";
    const fullUrl = `${baseUrl}/blog/${slug}`;

    // Get author name
    const authorName = post.author?.node?.name || "Creative Line";

    // Get categories for article:section
    const categories = post.categories?.nodes?.filter(c => c.name) || [];
    const mainCategory = categories[0]?.name;

    // Get tags
    const tags = post.tags?.nodes?.filter(t => t.name)?.map(t => t.name!) || [];

    return {
        title,
        description,
        alternates: {
            canonical: fullUrl,
        },
        robots: {
            index: true,
            follow: true,
            googleBot: {
                index: true,
                follow: true,
                'max-video-preview': -1,
                'max-image-preview': 'large',
                'max-snippet': -1,
            },
        },
        openGraph: {
            title: seo.opengraphTitle || title,
            description: seo.opengraphDescription || description,
            url: fullUrl,
            siteName: "Creative Line",
            locale: "en_US",
            type: "article",
            publishedTime: post.date || undefined,
            modifiedTime: post.modified || post.date || undefined,
            authors: [authorName],
            section: mainCategory,
            tags: tags,
            images: ogImage ? [{
                url: ogImage,
                width: 1200,
                height: 630,
                alt: post.featuredImage?.node?.altText || title,
            }] : undefined,
        },
        twitter: {
            card: ogImage ? "summary_large_image" : "summary",
            title: seo.twitterTitle || title,
            description: seo.twitterDescription || description,
            images: ogImage ? [ogImage] : undefined,
            creator: "@creativeline",
            site: "@creativeline",
        },
    };
}

/* ---------- Página Single ---------- */
const BlogSinglePage = async ({ params }: PageParams) => {
    const { slug } = await params;
    if (!slug) return notFound();

    const client = getClient();

    const { data } = await client.query<BlogPostResponse>({
        query: GET_BLOG_POST_BY_SLUG,
        variables: { slug },
    });

    const post = data.post;
    if (!post) return notFound();

    const authorNode = post.author?.node;

    const categories = (post.categories?.nodes || []).filter(
        (c): c is CategoryNode => !!c && !!c.name && !!c.slug
    );

    const tags = (post.tags?.nodes || []).filter(
        (t): t is TagNode => !!t && !!t.name && !!t.slug
    );

    const blogInfo = {
        id: post.id,
        title: post.title,
        date: post.date || undefined,
        modified: post.modified || undefined,
        excerpt: post.excerpt || undefined,
        author: authorNode?.name || undefined,
        featuredImageUrl: post.featuredImage?.node?.sourceUrl || undefined,
        featuredImageAlt: post.featuredImage?.node?.altText || undefined,
        contentHtml: post.content || undefined,
        categories: categories.map((c) => ({
            name: c.name || "",
            slug: c.slug || "",
            uri: c.uri || undefined,
        })),
        tags: tags.map((t) => ({
            name: t.name || "",
            slug: t.slug || "",
        })),
        authorAvatarUrl: authorNode?.avatar?.url || undefined,
        authorBio: authorNode?.description || undefined,
    };

    // Generate structured data
    const baseUrl = "https://creativeline.pt";
    const fullUrl = `${baseUrl}/blog/${post.slug}`;
    const cleanExcerpt = post.excerpt?.replace(/<[^>]*>/g, '').substring(0, 160) || '';

    // Por agora, não vamos calcular previous/next a partir do WP.
    // Mais tarde podemos adicionar isso com outra query.
    const previousPost = null;
    const nextPost = null;

    return (
        <LayoutV1>
            <BlogStructuredData
                title={post.title}
                description={cleanExcerpt || post.title}
                image={post.featuredImage?.node?.sourceUrl || undefined}
                datePublished={post.date || new Date().toISOString()}
                dateModified={post.modified || post.date || new Date().toISOString()}
                authorName={authorNode?.name || undefined}
                categories={categories.map(c => c.name || '').filter(Boolean)}
                url={fullUrl}
            />
            <Breadcrumb title={post.title} breadCrumb={post.title} />
            <BlogSingleContent
                sectionClass="default-padding-bottom"
                blogInfo={blogInfo}
                previousPost={previousPost}
                nextPost={nextPost}
            />
            <DarkClass />
            <ThemeDark />
        </LayoutV1>
    );
};

export default BlogSinglePage;
