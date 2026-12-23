import { useTexts } from "@/lib/i18n";
import { useVideo } from "@/store/video";

export function Recent() {
  const t = useTexts();
  const { recent, video, show } = useVideo();
  if (recent.length < 2) return null;
  return (
    <section aria-label={t.preview.recent} className="flex gap-2 overflow-x-auto p-1 lg:shrink-0">
      {recent.map((item) => (
        <button
          key={item.id}
          type="button"
          title={item.title}
          aria-label={item.title}
          aria-pressed={item.id === video?.id}
          onClick={() => show(item)}
          className="w-24 shrink-0 lg:w-20 cursor-pointer overflow-hidden rounded-md opacity-60 outline-accent transition-opacity hover:opacity-100 focus-visible:outline-2 aria-pressed:opacity-100 aria-pressed:outline-2"
        >
          <img
            src={`https://i.ytimg.com/vi/${item.id}/mqdefault.jpg`}
            alt=""
            loading="lazy"
            className="aspect-video w-full object-cover"
          />
        </button>
      ))}
    </section>
  );
}
