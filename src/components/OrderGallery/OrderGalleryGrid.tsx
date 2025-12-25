import styles from "./OrderGallery.module.css";
import OrderGalleryItem from "./OrderGalleryItem";

import img1 from "../../assets/img/1/item-order (1).png";
import img2 from "../../assets/img/1/item-order (2).png";
import img3 from "../../assets/img/1/item-order (3).png";
import img4 from "../../assets/img/1/item-order (4).png";
import img5 from "../../assets/img/1/item-order (5).png";
import img6 from "../../assets/img/1/item-order (6).png";
import img7 from "../../assets/img/1/item-order (7).png";
import img8 from "../../assets/img/1/item-order (8).png";
import img9 from "../../assets/img/1/item-order (9).png";

const images = [
  img1,
  img2,
  img3,
  img4,
  img5,
  img6,
  img7,
  img8,
  img9,
];

const OrderGalleryGrid = () => {
  return (
    <div className={styles["order-section__grid"]}>
      {images.map((src, index) => (
        <OrderGalleryItem
          key={index}
          src={src}
          alt={`Фото заказа ${index + 1}`}
        />
      ))}
    </div>
  );
};

export default OrderGalleryGrid;
