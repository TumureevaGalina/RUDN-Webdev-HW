import styles from "./Items.module.css";
import OrderControl from "./OrderControl";

type ItemCardProps = {
  title: string;
  description: string;
  image: string;
};

const ItemCard = ({ title, description, image }: ItemCardProps) => {
  return (
    <div className={styles["item-card"]}>
      <div className={styles["item-image"]}>
        <img src={image} alt={title} />
      </div>

      <div className={styles["item-details"]}>
        <h3 className={styles["item-name"]}>{title}</h3>
        <p className={styles["item-description"]}>{description}</p>

        <div className={styles["item-footer"]}>
          <span className={styles["item-price"]}>150 ₽/шт.</span>
             <OrderControl price={150} />
        </div>
      </div>
    </div>
  );
};

export default ItemCard;
