import Container from "@/components/Container/Container";
import CamperList from "@/components/CamperList/CamperList";
import Filters from "@/components/Filters/Filters";
import styles from "./CatalogPage.module.css";

export default function CatalogPage() {
  return (
    <main className="page">
      <section className="section">
        <Container>
          <div className={styles.layout}>
            <Filters />
            <CamperList />
          </div>
        </Container>
      </section>
    </main>
  );
}