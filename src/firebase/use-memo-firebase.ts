'use client';

import { useMemo, useRef } from 'react';

/**
 * A custom hook to memoize Firebase references/queries.
 * It uses a ref to keep track of dependencies and only re-creates the value
 * when the dependencies actually change.
 */
export function useMemoFirebase<T>(factory: () => T, deps: any[]): T {
  return useMemo(factory, deps);
}
