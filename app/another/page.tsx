import { ViewTransition } from "react";
import styles from "./page.module.css";

export default function Home() {
  return (
    <ViewTransition enter={styles["enter-slide-left"]}>
      <div className={styles.page}>
        <article>
          <h1>2nd page</h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
            culpa qui officia deserunt mollit anim id est laborum.
          </p>
          <p>
            Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam
            varius, turpis et commodo pharetra, est eros bibendum elit, nec
            luctus purus metus non enim. Duis est dolor, dapibus eu, fermentum
            adipiscing, dapibus vitae, est. Aenean auctor tellus et metus.
            Maecenas dapibus lacus et libero.
          </p>
          <p>
            Nullam quis risus eget urna mollis ornare vel eu leo. Donec sed odio
            dui. Aenean eu leo quam. Pellentesque ornare sem lacinia quam
            venenatis vestibulum. Duis mollis, est non commodo luctus, nisi erat
            porttitor ligula, eget lacinia odio sem nec elit.
          </p>
          <p>
            <strong>Author:</strong> John Doe
          </p>
          <p>
            <strong>Date:</strong> January 10, 2026
          </p>
        </article>
      </div>
    </ViewTransition>
  );
}
