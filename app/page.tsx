import Image from "next/image";
import styles from "./page.module.css";
import MultipleSelect from "@/components/Selector";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <MultipleSelect />
      </main>
    </div>
  );
}
