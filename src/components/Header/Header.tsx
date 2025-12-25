import styles from "./Header.module.css";

const Header = () => {
  return (
    <header className={styles.headerRoot}>
      <div className={styles.headerInner}>
        <div className={styles.headerLeft}>
          <span className={styles.brand}>Сладкий сундук</span>

         
        </div>

           <div className={styles.location__container
           } >

           <div className={styles.location}>
            <div>г. Санкт-Петербург</div>
            <div>ул. Куйбышева 31</div>
          </div>
        <div className={styles.headerRight}>

          <a href="tel:+78128449549" className={styles.phoneLink}>
            8 (812) 844-95-49
          </a>
          <span className={styles.workTime}>
            Ежедневно с 9:00 до 20:00
          </span>
        </div>
           </div>
      </div>
    </header>
  );
};

export default Header;
