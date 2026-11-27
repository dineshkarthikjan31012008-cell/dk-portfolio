import { createContext, useContext, useState, type ReactNode } from 'react';

export type CoreVisualMode = 'assembled' | 'exploded' | 'wireframe';

interface SceneControlContextValue {
  coreMode: CoreVisualMode;
  setCoreMode: (mode: CoreVisualMode) => void;
  accentHint: 'cyan' | 'blue' | 'purple';
  setAccentHint: (accent: 'cyan' | 'blue' | 'purple') => void;
}

const SceneControlContext = createContext<SceneControlContextValue>({
  coreMode: 'assembled',
  setCoreMode: () => {},
  accentHint: 'cyan',
  setAccentHint: () => {},
});

export function useSceneControl() {
  return useContext(SceneControlContext);
}

export function SceneControlProvider({ children }: { children: ReactNode }) {
  const [coreMode, setCoreMode] = useState<CoreVisualMode>('assembled');
  const [accentHint, setAccentHint] = useState<'cyan' | 'blue' | 'purple'>('cyan');

  return (
    <SceneControlContext.Provider
      value={{ coreMode, setCoreMode, accentHint, setAccentHint }}
    >
      {children}
    </SceneControlContext.Provider>
  );
}
