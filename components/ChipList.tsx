import styles from './ChipList.module.scss';

type ChipListProps = {
  items: string[];
  // Names the list for screen readers when no heading does
  label?: string;
  // For spacing around the list, which depends on where it sits
  className?: string;
};

// A row of small rounded tags: a project's stack, or a group of skills
const ChipList = ({ items, label, className }: ChipListProps) => (
  <ul
    className={className ? `${styles.chips} ${className}` : styles.chips}
    aria-label={label}
  >
    {items.map((item) => (
      <li key={item} className={styles.chip}>
        {item}
      </li>
    ))}
  </ul>
);

export default ChipList;
