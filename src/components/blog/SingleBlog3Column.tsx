import Image from "next/image";
import Link from "next/link";

export interface BlogCardData {
  id: string;
  slug?: string;
  title: string;
  date?: string;
  author?: string;
  featuredImageUrl?: string;
}

const SingleBlog3Column = ({ blog }: { blog: BlogCardData }) => {
  const { id, slug, title, date, author, featuredImageUrl } = blog;

  // Link do card:
  // - se tiver slug → /blog/[slug]
  // - se não tiver (caso dos dados de exemplo) → fallback antigo
  const href = slug ? `/blog/${slug}` : `/blog-single-with-sidebar/${id}`;

  const imageSrc = featuredImageUrl || "/assets/img/blog/4.jpg"; // fallback simples

  return (
    <div className="home-blog-style-one">
      <div className="thumb">
        <Link href={href}>
          <Image src={imageSrc} width={800} height={600} alt={title} />
        </Link>
        <div className="info">
          <div className="meta">
            <ul>
              {author && (
                <li>
                  <Link href="#" scroll={false}>
                    {author}
                  </Link>
                </li>
              )}
              {date && <li>{date}</li>}
            </ul>
          </div>
          <h2 className="post-title">
            <Link href={href}>{title}</Link>
          </h2>
          <Link href={href} className="button-regular">
            Continue Reading
            <i className="fas fa-long-arrow-right" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SingleBlog3Column;
