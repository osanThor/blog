"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import PaginationButtons from "@/components/posts/PaginationButtons";

type Props = {
  total: number;
  pageSize?: number;
  limit?: number;
};

export default function Pagination({ total, pageSize = 10, limit = 5 }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentPage = Number(searchParams.get("page")) || 1;

  const handleChangePage = (page: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", page.toString());
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <PaginationButtons
      currentPage={currentPage}
      total={total}
      pageSize={pageSize}
      limit={limit}
      onChange={handleChangePage}
    />
  );
}
