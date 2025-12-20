import Image from "next/image";
import Link from "next/link";
import team1Thumb from "@/assets/img/team/9.jpg";
import BlogPostComments from "./BlogPostComments";
import BlogCommentForm from "./BlogCommentForm";
import handleSmoothScroll from "../utilities/handleSmoothScroll";
import SocialShareV3 from "../social/SocialShareV3";

type Category = {
    name: string;
    slug: string;
    uri?: string;
};

interface BlogSingleData {
    id: string;
    title: string;
    date?: string;
    modified?: string;
    excerpt?: string;
    author?: string;
    featuredImageUrl?: string;
    featuredImageAlt?: string;
    contentHtml?: string;
    categories?: Category[];
    tags?: { name: string; slug: string; }[];
    authorAvatarUrl?: string;
    authorBio?: string;
}

interface BlogSingleProps {
    blogInfo: BlogSingleData;
    sectionClass?: string;
    previousPost?: { slug: string; title: string } | null;
    nextPost?: { slug: string; title: string } | null;
}

const BlogSingleContent = ({
    blogInfo,
    sectionClass,
    previousPost,
    nextPost,
}: BlogSingleProps) => {
    const { title, date, featuredImageUrl, author, contentHtml, categories } =
        blogInfo || {};

    const firstTwoWords = (text?: string) =>
        text?.split(" ").slice(0, 2).join(" ") || "No title";

    return (
        <div
            className={`blog-area single full-blog ${sectionClass ? sectionClass : ""
                }`}
        >
            <div className="blog-content-white-bg">
                <div className="container">
                    <div className="blog-items">
                        <div className="row">
                            <div className="blog-content wow fadeInUp col-lg-10 offset-lg-1 col-md-12">
                                {/* blog Single Post */}
                                <article className="blog-style-one item" itemScope itemType="https://schema.org/Article">
                                    <div className="blog-item-box">
                                        {featuredImageUrl && (
                                            <div className="thumb mb-4">
                                                <div className="ratio ratio-21x9 position-relative rounded-3 overflow-hidden">
                                                    <Image
                                                        src={featuredImageUrl}
                                                        alt={blogInfo.featuredImageAlt || title || 'Blog post image'}
                                                        fill
                                                        sizes="(max-width: 1200px) 100vw, 1200px"
                                                        className="object-fit-cover d-block"
                                                        priority
                                                    />
                                                </div>
                                            </div>
                                        )}

                                        <div className="blog-reading-wrapper">
                                            <div className="info blog-reading">
                                                <div className="meta">
                                                    <ul>
                                                        {author && (
                                                            <li>
                                                                <Link href="#" onClick={handleSmoothScroll}>
                                                                    <i className="fas fa-user-circle" /> {author}
                                                                </Link>
                                                            </li>
                                                        )}
                                                        {date && (
                                                            <li>
                                                                <time dateTime={new Date(date).toISOString()}>
                                                                    <i className="far fa-calendar-alt" /> {new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                                                                </time>
                                                            </li>
                                                        )}
                                                    </ul>
                                                </div>

                                                <h1 className="post-title blog-reading-title">{title}</h1>

                                                {contentHtml && (
                                                    <div
                                                        className="post-content blog-reading-content"
                                                        dangerouslySetInnerHTML={{ __html: contentHtml }}
                                                    />
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </article>


                                {/* Post Author */}
                                <div className="post-author">
                                    <div className="thumb">
                                        <Image
                                            src={blogInfo.authorAvatarUrl || team1Thumb}
                                            alt={author || "Author"}
                                            width={80}
                                            height={80}
                                            className="rounded-circle"
                                        />
                                    </div>
                                    <div className="info">
                                        <h4>
                                            <Link href="#" onClick={handleSmoothScroll}>
                                                {author || "Author"}
                                            </Link>
                                        </h4>
                                        <p>
                                            {blogInfo.authorBio ||
                                                "Grursus mal suada faci lisis Lorem ipsum dolarorit more ametion consectetur elit. Vesti at bulum nec at odio aea the dumm ipsumm ipsum that dolocons rsus mal suada and fadolorit to the consectetur elit."}
                                        </p>
                                    </div>
                                </div>


                                {/* Post Tags / Categorias + Social Share */}
                                <div className="post-tags share">
                                    <div className="tags">
                                        <h4>Categories: </h4>
                                        {categories && categories.length > 0 ? (
                                            categories.map((cat) => (
                                                <Link
                                                    key={cat.slug}
                                                    href={cat.uri || "#"}
                                                    onClick={handleSmoothScroll}
                                                >
                                                    {cat.name}
                                                </Link>
                                            ))
                                        ) : (
                                            <span>No categories</span>
                                        )}
                                    </div>
                                    <div className="social">
                                        <h4>Share:</h4>
                                        <ul>
                                            <SocialShareV3 />
                                        </ul>
                                    </div>
                                </div>


                                {/* Post Pagination (opcional – só mostra se houver previous/next) */}
                                {(previousPost || nextPost) && (
                                    <div className="post-pagi-area">
                                        <div className="post-previous">
                                            {previousPost && (
                                                <Link href={`/blog/${previousPost.slug}`}>
                                                    <div className="icon">
                                                        <i className="fas fa-angle-double-left"></i>
                                                    </div>
                                                    <div className="nav-title">
                                                        Previous Post
                                                        <h5>{firstTwoWords(previousPost.title)}</h5>
                                                    </div>
                                                </Link>
                                            )}
                                        </div>
                                        <div className="post-next">
                                            {nextPost && (
                                                <Link href={`/blog/${nextPost.slug}`}>
                                                    <div className="nav-title">
                                                        Next Post
                                                        <h5>{firstTwoWords(nextPost.title)}</h5>
                                                    </div>
                                                    <div className="icon">
                                                        <i className="fas fa-angle-double-right"></i>
                                                    </div>
                                                </Link>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div >
        </div >
    );
};

export default BlogSingleContent;
