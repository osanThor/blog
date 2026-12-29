"use client";

import { Post } from "#site/content";
import Img from "@/components/common/Img";
import PaginationButtons from "@/components/posts/PaginationButtons";
import Link from "next/link";
import { useRef, useState } from "react";

const PAGE_SIZE = 10;

// 클라이언트로 전달되는 데이터이므로 본문(content)은 제외하고 필요한 필드만 받는다
export type SeriesItem = Pick<
  Post,
  "href" | "title" | "tags" | "date" | "cover" | "img" | "blurDataURL"
>;

type Props = {
  series: string;
  currentHref: string;
  list: SeriesItem[];
};
export default function PostSeriesContainer({
  series,
  currentHref,
  list,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  // 현재 보고 있는 글이 포함된 페이지에서 시작
  const [page, setPage] = useState(() => {
    const index = list.findIndex((item) => item.href === currentHref);
    return Math.floor(Math.max(index, 0) / PAGE_SIZE) + 1;
  });
  const visibleList = list.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleChangePage = (nextPage: number) => {
    setPage(nextPage);
    ref.current?.scrollIntoView({ block: "start" });
  };

  return (
    <div ref={ref} className="w-full mb-10 mt-5 scroll-mt-20">
      <div className="text-xl font-bold flex items-center gap-2 mb-5">
        시리즈
        <Link
          href={`/series/${series.replaceAll(" ", "_")}`}
          className="hover:underline"
        >
          {series}
          <sup className="text-sm">({list.length})</sup>
        </Link>
      </div>
      <ul className="flex flex-col gap-10">
        {visibleList.map((item) => {
          const isSamePost = currentHref === item.href;
          return (
            <li
              key={item.href}
              className="group flex flex-col content-visibility-auto contain-intrinsic-size-[auto_1000px]"
            >
              <Link
                href={`/post/${item.href}`}
                className="flex transition-all gap-7"
              >
                <div className="overflow-hidden w-full max-w-[10vw] min-w-[20%] max-h-[140px] rounded-lg mb-2 relative flex items-center justify-center">
                  <Img
                    className="object-cover w-full group-hover:scale-[1.1] transition-all duration-200"
                    src={item.cover}
                    alt={`cover-of-${item.title}`}
                    width={220}
                    height={item.img.width}
                    sizes={"200px"}
                    blurDataURL={item.blurDataURL}
                  />
                </div>
                <div className="w-full flex flex-col flex-grow">
                  <span className="text-xs md:text-sm font-medium text-yellow-600">
                    {item.tags.join(" & ")}
                  </span>
                  <h2
                    className={`${
                      isSamePost ? "text-violet-500" : ""
                    } text-xl font-bold mb-2 text-pretty flex group-hover:text-violet-400`}
                  >
                    {item.title}
                  </h2>
                  <div className="w-full flex items-center gap-2 justify-between">
                    <span className="text-xs md:text-sm font-medium text-neutral-500 ">
                      {item.date}
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
      {list.length > PAGE_SIZE && (
        <div className="mt-10">
          <PaginationButtons
            currentPage={page}
            total={list.length}
            pageSize={PAGE_SIZE}
            onChange={handleChangePage}
          />
        </div>
      )}
    </div>
  );
}
