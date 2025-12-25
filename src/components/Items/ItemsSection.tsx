import styles from "./Items.module.css";
import ItemCard from "./ItemCard";
import { items } from "../../data/items";

const ItemsSection = () => {
  return (
     <div className="container">

    <section>
      <h2 className={styles["title-heading"]}>
        Для любых событий и дорогих вам людей
      </h2>

      <div className={styles["items-grid"]}>
        {items.map((item) => (
          <ItemCard
            key={item.id}
            title={item.title}
            description={item.description}
            image={item.image}
          />
        ))}
      </div>
    </section>
     </div>
  );
};

export default ItemsSection;
