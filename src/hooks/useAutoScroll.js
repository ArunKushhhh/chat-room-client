import { useEffect } from "react";

export default function useAutoScroll(ref, deps) {
  useEffect(() => {
    if (!ref.current) return;
    ref.current.scrollTop = ref.current.scrollHeight;
  }, deps);
}