import styles from "./OrderGallery.module.css";
import OrderGalleryGrid from "./OrderGalleryGrid";

const OrderGallery = () => {
  return (
    <section className={styles["order-section"]}>
      <div className={styles["order-section__header"]}>
        <h2 className={styles["order-section__title"]}>
          Сделали более 3.000 заказов за 2 года
        </h2>
        <p className={styles["order-section__text"]}>
          Посмотрите фото реальных заказов из нашего Instagram
        </p>
      </div>

      <OrderGalleryGrid />
    </section>
  );
};

export default OrderGallery;
