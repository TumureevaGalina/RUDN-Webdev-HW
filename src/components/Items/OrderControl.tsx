import { useState } from "react";
import styles from "./Items.module.css";

type OrderControlProps = {
  price: number;
};

const OrderControl = ({ price }: OrderControlProps) => {
  const [count, setCount] = useState(0);

  const increase = () => setCount((prev) => prev + 1);
  const decrease = () =>
    setCount((prev) => (prev > 0 ? prev - 1 : 0));

  if (count === 0) {
    return (
      <button
        className={styles["item-button"]}
        onClick={increase}
      >
        Заказать
      </button>
    );
  }

  return (
    <div className={styles["order-control"]}>
      <button
        className={styles["counter-btn"]}
        onClick={decrease}
      >
        −
      </button>

      <span className={styles["counter-value"]}>
        {count}
      </span>

      <button
        className={styles["counter-btn"]}
        onClick={increase}
      >
        +
      </button>

      <span className={styles["total-price"]}>
        {count * price} ₽
      </span>
    </div>
  );
};

export default OrderControl;
