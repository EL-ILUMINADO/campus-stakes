"use client";

import useEmblaCarousel from "embla-carousel-react";
import { MatchCard } from "@/components/MatchCard";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface Match {
  id: string;
  teamA: string;
  teamB: string;
  startTime: Date;
  status: string;
  totalPot: number;
}

interface MatchesCarouselProps {
  matches: Match[];
}

export function MatchesCarousel({ matches }: MatchesCarouselProps) {
  const [emblaRef] = useEmblaCarousel({ align: "start", dragFree: true });

  if (matches.length === 0) return null;

  return (
    <section className="mb-12">
      <div className="px-4 flex items-center justify-between mb-4">
        <h2 className="text-zinc-100 font-bold font-space-grotesk tracking-wide text-lg">
          Upcoming Heat
        </h2>
        <Button
          variant="ghost"
          size="sm"
          className="text-zinc-500 hover:text-white text-xs gap-1"
        >
          View all <ArrowRight size={12} />
        </Button>
      </div>

      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-4 px-4">
          {matches.map((match) => (
            <div
              className="flex-[0_0_85%] md:flex-[0_0_45%] lg:flex-[0_0_30%] min-w-0 pl-4"
              key={match.id}
            >
              <MatchCard
                id={match.id}
                teamA={match.teamA}
                teamB={match.teamB}
                startTime={match.startTime}
                status={match.status}
                totalPot={match.totalPot}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
