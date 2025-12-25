import styles from "./Items.module.css";
import { items } from "../../data/items";
import ProductCard from "./ItemCard";

const ItemsGrid: React.FC = () => {
  return (
    <div className={styles.grid}>
      {items.map((item) => (
        <ProductCard
          key={item.id}
          title={item.title}
          description={item.description}
          image={item.image}
        />
      ))}
    </div>
  );
};

export default ItemsGrid;
