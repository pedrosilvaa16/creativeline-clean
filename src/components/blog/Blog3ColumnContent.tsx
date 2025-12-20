"use client";

import SingleBlog3Column, { BlogCardData } from "./SingleBlog3Column";
import BlogV3Data from "@/assets/jsonData/blog/BlogV3Data.json";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import Pagination from "react-paginate";

interface Blog3ColumnProps {
  sectionClass?: string;
  /** Quando vierem posts do WordPress, entram aqui */
  posts?: BlogCardData[];
  /** Total de páginas (quando a paginação vier do servidor) */
  totalPages?: number;
  /** Página actual (quando vem do servidor) */
  currentPage?: number;
}

const ITEMS_PER_PAGE = 6;

const Blog3ColumnContent = ({
  sectionClass,
  posts,
  totalPages: totalPagesProp,
  currentPage: currentPageProp,
}: Blog3ColumnProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Página inicial vinda da URL (?page=x)
  const pageFromUrl = Number(searchParams.get("page")) || 1;

  // Se o servidor nos disser qual é a página actual, usamos isso; senão, usamos o URL.
  const [currentPage, setCurrentPage] = useState(
    currentPageProp || pageFromUrl
  );

  useEffect(() => {
    if (currentPageProp) {
      setCurrentPage(currentPageProp);
    } else {
      setCurrentPage(pageFromUrl);
    }
  }, [currentPageProp, pageFromUrl]);

  // Se tivermos posts + totalPages nas props, assumimos que vêm do WordPress (paginação no servidor)
  const isServerPaginated =
    Array.isArray(posts) && posts.length > 0 && typeof totalPagesProp === "number";

  // Dados normalizados para o componente de card
  const currentBlogData: BlogCardData[] = useMemo(() => {
    if (isServerPaginated && posts) {
      // Já vem tudo pronto do servidor (WP)
      return posts;
    }

    // Fallback: usar o JSON antigo e paginar no cliente
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    const slice = BlogV3Data.slice(startIndex, endIndex);

    return slice.map((b: any) => ({
      id: String(b.id),
      title: b.title2 || b.title,
      date: b.date,
      author: b.author,
      featuredImageUrl: `/assets/img/blog/${b.thumb}`,
    }));
  }, [isServerPaginated, posts, currentPage]);

  const totalPages = useMemo(() => {
    if (isServerPaginated && typeof totalPagesProp === "number") {
      return totalPagesProp;
    }
    return Math.ceil(BlogV3Data.length / ITEMS_PER_PAGE);
  }, [isServerPaginated, totalPagesProp]);

  const handlePageClick = (data: { selected: number }) => {
    const selectedPage = data.selected + 1;
    setCurrentPage(selectedPage);

    // Actualiza a URL para /blog?page=X
    router.push(`/blog?page=${selectedPage}`);

    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 200);
  };

  return (
    <div
      className={`blog-area blog-grid-colum ${
        sectionClass ? sectionClass : ""
      }`}
    >
      <div className="container">
        <div className="row">
          {currentBlogData.map((blog) => (
            <div className="col-lg-4 col-md-6 mb-50" key={blog.id}>
              <SingleBlog3Column blog={blog} />
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="row">
          <div className="col-md-12 pagi-area text-center">
            <Pagination
              previousLabel={
                currentPage === 1 ? (
                  <i className="fas fa-ban"></i>
                ) : (
                  <i className="fas fa-angle-double-left"></i>
                )
              }
              nextLabel={
                currentPage === totalPages ? (
                  <i className="fas fa-ban"></i>
                ) : (
                  <i className="fas fa-angle-double-right"></i>
                )
              }
              breakLabel={"..."}
              pageCount={totalPages}
              marginPagesDisplayed={2}
              pageRangeDisplayed={5}
              onPageChange={handlePageClick}
              containerClassName={"pagination text-center"}
              activeClassName={"active"}
              pageClassName={"page-item"}
              pageLinkClassName={"page-link"}
              previousLinkClassName={"page-link"}
              nextLinkClassName={"page-link"}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog3ColumnContent;
