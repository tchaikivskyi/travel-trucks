import Link from "next/link";
import Container from "../Container/Container";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <Container className={styles.container}>
        <Link href="/" className={styles.logo}>
          TravelTrucks
        </Link>

        <nav className={styles.nav}>
          <Link href="/" className={styles.link}>
            Home
          </Link>
          <Link href="/catalog" className={styles.link}>
            Catalog
          </Link>
        </nav>
      </Container>
    </header>
  );
}