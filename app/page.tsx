import Link from "next/link";
import { ViewTransition } from "react";
import styles from "./page.module.css";

export default function Home() {
  return (
    <ViewTransition>
      <div className={styles.page}>
        <Link href={"/another"} className={styles.centeredLink}>
          next page &gt;
        </Link>
      </div>
    </ViewTransition>
  );
}
