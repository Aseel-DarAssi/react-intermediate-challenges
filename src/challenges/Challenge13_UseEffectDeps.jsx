import { useEffect } from "react";

export default function Challenge13_UseEffectDeps({ userId }) {
  useEffect(() => {
    console.log("Fetch user", userId);
  }, [userId]);

  return null;
}
