import { useEffect, useState, useRef } from "react";

interface DebounceOptions {
  delay?: number;
  leading?: boolean;
  trailing?: boolean;
}

/**
 * Enhanced debounce hook with leading/trailing options
 *
 * @param value - The value to debounce
 * @param options - Configuration options
 * @returns The debounced value
 */
export function useDebounce<T>(value: T, options?: DebounceOptions): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const isFirstCallRef = useRef(true);

  const { delay = 500, leading = false, trailing = true } = options || {};

  useEffect(() => {
    if (isFirstCallRef.current && leading) {
      setDebouncedValue(value);
      isFirstCallRef.current = false;
    }

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    timerRef.current = setTimeout(() => {
      if (trailing) {
        setDebouncedValue(value);
      }
      isFirstCallRef.current = true;
    }, delay);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [value, delay, leading, trailing]);

  return debouncedValue;
}
