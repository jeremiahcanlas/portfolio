import styles from './Hero.module.scss';

// Seconds each line stays up, and the share of that time it holds still
// before sliding to the next line.
export const SECONDS_PER_ITEM = 2.5;
const HOLD = 0.72;

const round = (n: number) => Number(n.toFixed(2));

// Keyframes for a column of `count` lines plus a copy of the first, so the
// last slide lands on the copy and the loop restarts without a jump.
export const rotatorKeyframes = (name: string, count: number) => {
  const step = 100 / count;
  const shift = 100 / (count + 1);
  const frames = Array.from({ length: count }, (_, i) => {
    const y = round(-shift * i);
    return `${round(step * i)}%,${round(step * (i + HOLD))}%{transform:translateY(${y}%)}`;
  });
  frames.push(`100%{transform:translateY(${round(-shift * count)}%)}`);
  return `@keyframes ${name}{${frames.join('')}}`;
};

export const rotatorAnimation = (name: string, count: number) =>
  `${name} ${count * SECONDS_PER_ITEM}s cubic-bezier(0.7, 0, 0.2, 1) infinite`;

// Labels can repeat (several captions say "Madhaus.io"), so each line
// carries its own id for the React key.
type RotatorItem = { id: string; label: string };

const Rotator = ({
  items,
  name,
  itemClassName,
}: {
  items: RotatorItem[];
  name: string;
  itemClassName?: string;
}) => {
  const firstItem = items[0];
  if (!firstItem) return null;

  // The copy of the first line that the loop lands on before restarting
  const lines = [...items, { ...firstItem, id: `${firstItem.id}-loop` }];

  return (
    <span className={styles.rot}>
      <span
        className={styles.col}
        style={{ animation: rotatorAnimation(name, items.length) }}
      >
        {lines.map((line) => (
          <span key={line.id} className={itemClassName}>
            {line.label}
          </span>
        ))}
      </span>
    </span>
  );
};

export default Rotator;
