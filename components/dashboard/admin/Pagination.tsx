"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { useState, useTransition } from "react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  baseUrl: string;
}

export function Pagination({
  currentPage,
  totalPages,
  baseUrl,
}: PaginationProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [loadingPage, setLoadingPage] = useState<number | null>(null);

  const navigateToPage = (page: number) => {
    setLoadingPage(page);
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", page.toString());

    startTransition(() => {
      router.push(`${baseUrl}?${params.toString()}`);
    });
  };

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const maxVisible = 7; // Show max 7 page numbers

    if (totalPages <= maxVisible) {
      // Show all pages if total is small
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Always show first page
      pages.push(1);

      if (currentPage > 3) {
        pages.push("...");
      }

      // Show pages around current page
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      if (currentPage < totalPages - 2) {
        pages.push("...");
      }

      // Always show last page
      pages.push(totalPages);
    }

    return pages;
  };

  if (totalPages <= 1) return null;

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
      <p className="text-sm text-zinc-400">
        Page {currentPage} of {totalPages}
      </p>

      <div className="flex items-center gap-1">
        <Button
          size="sm"
          variant="outline"
          onClick={() => navigateToPage(currentPage - 1)}
          disabled={currentPage === 1 || isPending}
          className="border-zinc-700"
        >
          {isPending && loadingPage === currentPage - 1 ? (
            <Loader2 className="w-4 h-4 mr-1 animate-spin" />
          ) : (
            <ChevronLeft className="w-4 h-4 mr-1" />
          )}
          Previous
        </Button>

        <div className="hidden sm:flex items-center gap-1 mx-2">
          {getPageNumbers().map((page, index) => {
            if (page === "...") {
              return (
                <span key={`ellipsis-${index}`} className="px-2 text-zinc-500">
                  ...
                </span>
              );
            }

            const pageNum = page as number;
            const isActive = pageNum === currentPage;

            return (
              <Button
                key={pageNum}
                size="sm"
                variant={isActive ? "default" : "outline"}
                onClick={() => navigateToPage(pageNum)}
                disabled={isPending}
                className={
                  isActive
                    ? "bg-green-500 hover:bg-green-600 text-white"
                    : "border-zinc-700 hover:bg-zinc-800"
                }
              >
                {isPending && loadingPage === pageNum ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  pageNum
                )}
              </Button>
            );
          })}
        </div>

        <Button
          size="sm"
          variant="outline"
          onClick={() => navigateToPage(currentPage + 1)}
          disabled={currentPage === totalPages || isPending}
          className="border-zinc-700"
        >
          Next
          {isPending && loadingPage === currentPage + 1 ? (
            <Loader2 className="w-4 h-4 ml-1 animate-spin" />
          ) : (
            <ChevronRight className="w-4 h-4 ml-1" />
          )}
        </Button>
      </div>
    </div>
  );
}
