import styles from './Rotator.module.scss';

// The element whose animation moves one line at a time. The hero's pause
// finds the animation by this class, so it can stop between two lines.
export const ROTATOR_COLUMN_CLASS = styles.column;

// Labels can repeat (several captions say "Madhaus.io"), so each line
// carries its own id for the React key.
type RotatorItem = { id: string; label: string };

// Shows one line at a time, sliding up to the next. The keyframes are written
// in Rotator.module.scss for the number of lines in data/hero.json, so `items`
// must have that many.
const Rotator = ({
  items,
  itemClassName,
}: {
  items: RotatorItem[];
  itemClassName?: string;
}) => {
  const firstItem = items[0];
  if (!firstItem) return null;

  // The copy of the first line that the loop lands on before restarting
  const lines = [...items, { ...firstItem, id: `${firstItem.id}-loop` }];

  return (
    <span className={styles.window}>
      <span className={styles.column}>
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
