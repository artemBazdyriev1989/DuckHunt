import styles from "./index.module.scss";

const Footer = () => {
  return (
    <>
      <p>Hover over the duck and left-click!</p>

      <p className={styles.font}>
        Rounds start automatically every 10-30 seconds
      </p>
    </>
  );
};

export default Footer;
