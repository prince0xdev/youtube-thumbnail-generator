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
    <div className="mx-auto flex min-h-dvh max-w-[88rem] flex-col px-4 sm:px-6 lg:h-dvh lg:min-h-[34rem]">
      <Header />
      {/* On a computer both sides stay in place and only the settings scroll. On a phone the page scrolls. */}
      <main className="grid flex-1 grid-cols-1 content-start gap-4 lg:min-h-0 lg:grid-cols-[minmax(0,1fr)_21rem] lg:grid-rows-1 lg:content-stretch lg:gap-6 xl:grid-cols-[minmax(0,1fr)_24rem]">
        <div className="gap-4 max-lg:contents lg:flex lg:min-h-0 lg:min-w-0 lg:flex-col">
          <LinkField isImageMissing={isImageMissing} />
          <Stage scene={scene} isReady={isReady} />
          <ExportBar scene={scene} isReady={isReady} />
          <Recent />
        </div>
        <Settings scene={scene} />
      </main>
      <Footer />
      <Toast.Provider placement="bottom" />
    </div>
  );
}
