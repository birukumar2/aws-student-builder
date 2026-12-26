import { useEffect, useState } from 'react';
import { CloudCursor } from '@/components/ui/cloud-cursor';
import { CursorGlow } from '@/components/ui/cursor-glow';
import { SmoothCursor } from '@/components/ui/smooth-cursor';

export function PointerEffects() {
  const [isFinePointer, setIsFinePointer] = useState(true);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: fine)');
    const updatePointer = () => setIsFinePointer(mediaQuery.matches);
    updatePointer();
    mediaQuery.addEventListener('change', updatePointer);
    return () => mediaQuery.removeEventListener('change', updatePointer);
  }, []);

  if (!isFinePointer) return null;

  return (
    <>
      <SmoothCursor cursor={<CloudCursor />} />
      <CursorGlow />
    </>
  );
}
