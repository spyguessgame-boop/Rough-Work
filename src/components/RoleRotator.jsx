import { useEffect, useState } from "react";

/* Quietly cycles through the hero roles — a soft crossfade,
   the kind of subtle motion Apple would allow in a hero. */
export default function RoleRotator({ roles, interval = 2600 }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (
      roles.length < 2 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }
    const t = setInterval(() => setIndex((i) => (i + 1) % roles.length), interval);
    return () => clearInterval(t);
  }, [roles, interval]);

  return (
    <span key={index} className="rotator__item">
      {roles[index]}
    </span>
  );
}
