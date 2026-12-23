import { useSyncExternalStore } from "react";

let isReady = false;

/** The canvas cannot wait for a font by itself: it would draw with another one. */
export const fontsReady = Promise.all(
  [400, 500, 600].map((weight) => document.fonts.load(`${weight} 16px "Roboto Variable"`, "Aé")),
).then(
  () => void (isReady = true),
  () => void (isReady = true),
);

const subscribe = (tell: () => void) => {
  void fontsReady.then(tell);
  return () => {};
};

export const useFonts = () => useSyncExternalStore(subscribe, () => isReady);
