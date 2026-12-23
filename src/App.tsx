import { Toast } from "@heroui/react";
import { useEffect } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { LinkField } from "@/components/preview/LinkField";
import { Recent } from "@/components/preview/Recent";
import { Stage } from "@/components/preview/Stage";
import { ExportBar } from "@/components/settings/ExportBar";
import { Settings } from "@/components/settings/Settings";
import { useScene } from "@/lib/use-scene";
import { useSettings } from "@/store/settings";
import { useVideo } from "@/store/video";

export function App() {
  const { lang, isDark } = useSettings();
  const { scene, isReady, isImageMissing } = useScene();

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
    document.documentElement.classList.toggle("dark", isDark);
  }, [lang, isDark]);

  useEffect(() => {
    const { video, link, open } = useVideo.getState();
    if (!video) void open(link);
  }, []);

  return (
    <div className="mx-auto flex min-h-dvh max-w-[88rem] flex-col px-4 sm:px-6">
      <Header />
      <main className="grid flex-1 grid-cols-1 content-start items-start gap-4 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-6">
        {/* On a phone the parts follow each other, so the preview can stay in sight while scrolling. */}
        <div className="min-w-0 gap-4 max-lg:contents lg:sticky lg:top-4 lg:grid lg:grid-cols-1">
          <LinkField isImageMissing={isImageMissing} />
          <Stage scene={scene} isReady={isReady} />
          <ExportBar scene={scene} isReady={isReady} />
          <Recent />
        </div>
        <Settings scene={scene} />
      </main>
      <Footer />
      <Toast.Provider placement="top" />
    </div>
  );
}
