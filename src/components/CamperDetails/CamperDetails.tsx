import Image from "next/image";
import type { Camper } from "@/types/camper";
import BookingForm from "@/components/BookingForm/BookingForm";
import styles from "./CamperDetails.module.css";

type CamperDetailsProps = {
  camper: Camper;
};

const vehicleFeatures = [
  "transmission",
  "engine",
  "AC",
  "bathroom",
  "kitchen",
  "TV",
  "radio",
  "refrigerator",
  "microwave",
  "gas",
  "water",
] as const;

const vehicleDetails = [
  "form",
  "length",
  "width",
  "height",
  "tank",
  "consumption",
] as const;

export default function CamperDetails({ camper }: CamperDetailsProps) {
  return (
    <div>
      <h1 className={styles.title}>{camper.name}</h1>

      <div className={styles.meta}>
        <span>⭐ {camper.rating} ({camper.reviews.length} Reviews)</span>
        <span>{camper.location}</span>
      </div>

      <p className={styles.price}>€{camper.price.toFixed(2)}</p>

      <ul className={styles.gallery}>
        {camper.gallery.map((image) => (
          <li key={image.original}>
            <Image
              src={image.original}
              alt={camper.name}
              width={292}
              height={312}
              className={styles.image}
            />
          </li>
        ))}
      </ul>

      <p className={styles.description}>{camper.description}</p>

      <div className={styles.contentGrid}>
        <div>
          <div className={styles.featuresBox}>
            <ul className={styles.features}>
              {vehicleFeatures.map((feature) => {
                const value = camper[feature];

                if (typeof value === "boolean" && !value) {
                  return null;
                }

                return (
                  <li key={feature}>
                    {typeof value === "boolean" ? feature : value}
                  </li>
                );
              })}
            </ul>

            <h2 className={styles.subtitle}>Vehicle details</h2>

            <ul className={styles.details}>
              {vehicleDetails.map((detail) => (
                <li key={detail}>
                  <span>{detail}</span>
                  <span>{camper[detail]}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.reviews}>
            {camper.reviews.map((review) => (
              <div key={review.reviewer_name} className={styles.review}>
                <div className={styles.avatar}>
                  {review.reviewer_name[0]}
                </div>

                <div>
                  <h3 className={styles.reviewName}>
                    {review.reviewer_name}
                  </h3>
                  <p className={styles.stars}>
                    {"★".repeat(review.reviewer_rating)}
                    {"☆".repeat(5 - review.reviewer_rating)}
                  </p>
                  <p>{review.comment}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <BookingForm />
      </div>
    </div>
  );
}