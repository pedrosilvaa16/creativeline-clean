// src/graphql/blog.ts
import { gql } from "@apollo/client";

/**
 * Lista de posts do blog com paginação clássica (offset + size).
 * Vai ser usada em /blog?page=1,2,3,...
 */
export const GET_BLOG_POSTS = gql`
  query GetBlogPosts($first: Int!) {
    posts(
      where: {
        status: PUBLISH
        orderby: { field: DATE, order: DESC }
      }
      first: $first
    ) {
      nodes {
        id
        slug
        title
        date
        featuredImage {
          node {
            sourceUrl
            altText
            mediaDetails {
              width
              height
            }
          }
        }
        author {
          node {
            name
          }
        }
      }
    }
  }
`;

/**
 * Post individual, para /blog/[slug] – esta parte mantém-se como tínhamos.
 */
export const GET_BLOG_POST_BY_SLUG = gql`
  query GetBlogPostBySlug($slug: ID!) {
    post(id: $slug, idType: SLUG) {
      id
      slug
      title
      date
      modified
      excerpt
      content
      featuredImage {
        node {
          sourceUrl
          altText
          mediaDetails {
            width
            height
          }
        }
      }
      author {
        node {
          name
          slug
          description
          avatar {
            url
          }
        }
      }
      categories {
        nodes {
          id
          name
          slug
          uri
        }
      }
      tags {
        nodes {
          id
          name
          slug
        }
      }
      seo {
        title
        metaDesc
        opengraphTitle
        opengraphDescription
        opengraphImage {
          sourceUrl
        }
        twitterTitle
        twitterDescription
      }
    }
  }
`;
