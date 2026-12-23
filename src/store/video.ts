import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Texts } from "@/lib/card/types";
import { fetchVideo, readVideoId, YoutubeError, type Problem, type Video } from "@/lib/youtube";

const FIRST = "https://www.youtube.com/watch?v=hqsHSRvZWCg";
const MAX_RECENT = 6;

type State = {
  link: string;
  video: Video | null;
  recent: Video[];
  edits: Partial<Texts>;
  /** The user's own picture. It lives in this tab only. */
  image: string | null;
  isLoading: boolean;
  problem: Problem | null;
  setLink: (link: string) => void;
  open: (link: string) => Promise<void>;
  show: (video: Video) => void;
  edit: (change: Partial<Texts>) => void;
  resetEdits: () => void;
  setImage: (file: File | null) => void;
};

export const linkOf = (id: string) => `https://www.youtube.com/watch?v=${id}`;

let last = 0;

export const useVideo = create<State>()(
  persist(
    (set, get) => ({
      link: FIRST,
      video: null,
      recent: [],
      edits: {},
      image: null,
      isLoading: false,
      problem: null,
      setLink: (link) => set({ link, problem: null }),
      open: async (link) => {
        const turn = ++last;
        const id = readVideoId(link);
        if (!id) return void set({ link, problem: "link", isLoading: false });
        set({ link, problem: null, isLoading: true });
        try {
          const video = await fetchVideo(id);
          if (turn === last) get().show(video);
        } catch (error) {
          const problem = error instanceof YoutubeError ? error.problem : "service";
          if (turn === last) set({ problem, isLoading: false });
        }
      },
      show: (video) => {
        last++;
        get().setImage(null);
        const recent = [video, ...get().recent.filter((v) => v.id !== video.id)].slice(0, MAX_RECENT);
        set({ video, recent, edits: {}, link: linkOf(video.id), problem: null, isLoading: false });
      },
      edit: (change) => set((s) => ({ edits: { ...s.edits, ...change } })),
      resetEdits: () => set({ edits: {} }),
      setImage: (file) => {
        const before = get().image;
        if (before) URL.revokeObjectURL(before);
        set({ image: file && URL.createObjectURL(file) });
      },
    }),
    {
      name: "yt-card-video",
      version: 1,
      // After a wrong link, the next visit starts again from the last video that worked.
      partialize: ({ video, recent, edits }) => ({ video, recent, edits, link: video ? linkOf(video.id) : FIRST }),
    },
  ),
);
