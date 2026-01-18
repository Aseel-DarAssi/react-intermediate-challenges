import { useEffect } from "react";

export default function Challenge14_AbortFetch({ query }) {
  useEffect(() => {
    const controller = new AbortController();
    return () => controller.abort();
  }, [query]);

  return null;
}
