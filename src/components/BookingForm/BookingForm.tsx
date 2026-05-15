"use client";

import { FormEvent } from "react";
import Button from "@/components/ui/Button/Button";
import styles from "./BookingForm.module.css";

export default function BookingForm() {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    alert("Booking successfully created!");
    event.currentTarget.reset();
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2 className={styles.title}>Book your campervan now</h2>
      <p className={styles.text}>
        Stay connected! We are always ready to help you.
      </p>

      <input className={styles.field} type="text" name="name" placeholder="Name*" required />
      <input className={styles.field} type="email" name="email" placeholder="Email*" required />
      <input className={styles.field} type="date" name="date" required />

      <textarea
        className={`${styles.field} ${styles.textarea}`}
        name="comment"
        placeholder="Comment"
      />

      <Button type="submit">Send</Button>
    </form>
  );
}