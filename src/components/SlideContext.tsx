import { createContext, useContext } from 'react';

export interface SlidePlaybackContextValue {
  mode: 'slide' | 'reference';
  fragmentStep: number;
  maxFragments: number;
  setFragmentStep: (step: number) => void;
  reducedMotion: boolean;
}

export const SlidePlaybackContext = createContext<SlidePlaybackContextValue>({
  mode: 'reference',
  fragmentStep: 999,
  maxFragments: 0,
  setFragmentStep: () => {},
  reducedMotion: false,
});

export function useSlidePlayback() {
  return useContext(SlidePlaybackContext);
}
