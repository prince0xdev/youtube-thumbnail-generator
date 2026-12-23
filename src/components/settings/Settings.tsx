import { Tabs } from "@heroui/react";
import { useTexts } from "@/lib/i18n";
import type { Scene } from "@/lib/card/types";
import { BackgroundTab } from "./BackgroundTab";
import { Presets } from "./Presets";
import { StyleTab } from "./StyleTab";
import { TextsTab } from "./TextsTab";

const TABS = [
  ["style", StyleTab],
  ["background", BackgroundTab],
  ["texts", TextsTab],
] as const;

export function Settings({ scene }: { scene: Scene }) {
  const t = useTexts();
  return (
    <section className="grid min-w-0 grid-cols-1 gap-5 rounded-xl bg-surface p-4 sm:p-5">
      <Presets scene={scene} />
      <Tabs>
        <Tabs.ListContainer>
          <Tabs.List aria-label={t.tabs.style}>
            {TABS.map(([id]) => (
              <Tabs.Tab key={id} id={id}>
                {t.tabs[id]}
                <Tabs.Indicator />
              </Tabs.Tab>
            ))}
          </Tabs.List>
        </Tabs.ListContainer>
        {TABS.map(([id, Content]) => (
          <Tabs.Panel key={id} id={id} className="px-0 pt-4 pb-0">
            <Content />
          </Tabs.Panel>
        ))}
      </Tabs>
    </section>
  );
}
