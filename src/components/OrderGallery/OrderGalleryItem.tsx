import styles from "./OrderGallery.module.css";

type OrderGalleryItemProps = {
  src: string;
  alt: string;
};

const OrderGalleryItem = ({ src, alt }: OrderGalleryItemProps) => {
  return (
    <img
      className={styles["order-section__item"]}
      src={src}
      alt={alt}
    />
  );
};

export default OrderGalleryItem;
