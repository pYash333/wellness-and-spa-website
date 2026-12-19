import { useCallback, useState } from 'react';

/**
 * Small open/close state helper (menus, dialogs, accordions).
 * Returns stable callbacks so components do not re-create handlers.
 *
 * @param {boolean} [initiallyOpen=false]
 * @returns {{ isOpen: boolean, open: () => void, close: () => void, toggle: () => void }}
 */
export function useDisclosure(initiallyOpen = false) {
  const [isOpen, setIsOpen] = useState(initiallyOpen);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen((value) => !value), []);

  return { isOpen, open, close, toggle };
}

export default useDisclosure;
