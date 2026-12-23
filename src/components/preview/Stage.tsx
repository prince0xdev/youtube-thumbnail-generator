import { Skeleton } from "@heroui/react";
import { useTexts } from "@/lib/i18n";
import type { Scene } from "@/lib/card/types";
import { useVideo } from "@/store/video";
import { CardCanvas } from "./CardCanvas";

export function Stage({ scene, isReady }: { scene: Scene; isReady: boolean }) {
  const t = useTexts();
  const { isLoading, problem, video } = useVideo();
  const isWaiting = isLoading || (!isReady && !problem) || (!video && !problem);
  return (
    <section
      aria-label={t.preview.label}
      aria-busy={isWaiting}
      className="checker grid h-[38dvh] grid-cols-1 grid-rows-1 place-items-center overflow-hidden rounded-xl p-3 max-lg:sticky max-lg:top-0 max-lg:z-10 max-lg:shadow-lg sm:h-[44dvh] sm:p-5 lg:h-auto lg:min-h-0 lg:flex-1"
    >
      {isWaiting ? (
        <CardSkeleton label={t.preview.loading} />
      ) : (
        <CardCanvas
          scene={scene}
          label={`${t.preview.label}: ${scene.texts.title}`}
          className="max-h-full min-h-0 max-w-full rounded-sm"
        />
      )}
    </section>
  );
}

const CardSkeleton = ({ label }: { label: string }) => (
  <div role="status" aria-label={label} className="grid w-full max-w-72 gap-4 rounded-3xl bg-surface p-4 lg:max-w-96">
    <Skeleton className="aspect-video rounded-2xl" />
    <div className="flex gap-3">
      <Skeleton className="size-10 shrink-0 rounded-full" />
      <div className="grid flex-1 content-start gap-2">
        <Skeleton className="h-4 rounded-md" />
        <Skeleton className="h-4 w-2/3 rounded-md" />
        <Skeleton className="h-3 w-1/2 rounded-md" />
      </div>
    </div>
  </div>
);
