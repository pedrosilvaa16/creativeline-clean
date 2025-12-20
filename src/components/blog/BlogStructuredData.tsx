interface BlogStructuredDataProps {
    title: string;
    description?: string;
    image?: string;
    datePublished: string;
    dateModified?: string;
    authorName?: string;
    categories?: string[];
    url: string;
}

const BlogStructuredData = ({
    title,
    description,
    image,
    datePublished,
    dateModified,
    authorName,
    categories,
    url
}: BlogStructuredDataProps) => {
    const structuredData = {
        "@context": "https://schema.org",
        "@graph": [
            // Article Schema
            {
                "@type": "Article",
                "@id": `${url}#article`,
                "headline": title,
                "description": description || title,
                "image": image ? {
                    "@type": "ImageObject",
                    "url": image
                } : undefined,
                "datePublished": datePublished,
                "dateModified": dateModified || datePublished,
                "author": {
                    "@type": "Person",
                    "@id": `${url}#author`,
                    "name": authorName || "Creative Line"
                },
                "publisher": {
                    "@type": "Organization",
                    "@id": "https://creativeline.pt/#organization",
                    "name": "Creative Line",
                    "logo": {
                        "@type": "ImageObject",
                        "url": "https://creativeline.pt/assets/img/logo.png"
                    }
                },
                "mainEntityOfPage": {
                    "@type": "WebPage",
                    "@id": url
                },
                "articleSection": categories && categories.length > 0 ? categories[0] : undefined,
                "inLanguage": "en-US"
            },
            // Organization Schema
            {
                "@type": "Organization",
                "@id": "https://creativeline.pt/#organization",
                "name": "Creative Line",
                "url": "https://creativeline.pt",
                "logo": {
                    "@type": "ImageObject",
                    "url": "https://creativeline.pt/assets/img/logo.png"
                },
                "sameAs": [
                    "https://www.facebook.com/creativeline",
                    "https://www.linkedin.com/company/creativeline",
                    "https://twitter.com/creativeline"
                ]
            },
            // Breadcrumb Schema
            {
                "@type": "BreadcrumbList",
                "@id": `${url}#breadcrumb`,
                "itemListElement": [
                    {
                        "@type": "ListItem",
                        "position": 1,
                        "name": "Home",
                        "item": "https://creativeline.pt"
                    },
                    {
                        "@type": "ListItem",
                        "position": 2,
                        "name": "Blog",
                        "item": "https://creativeline.pt/blog"
                    },
                    {
                        "@type": "ListItem",
                        "position": 3,
                        "name": title,
                        "item": url
                    }
                ]
            }
        ]
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
    );
};

export default BlogStructuredData;
