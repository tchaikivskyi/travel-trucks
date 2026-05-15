"use client";

import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button/Button";
import type { Camper } from "@/types/camper";
import { useAppDispatch, useAppSelector } from "@hooks/useStore";
import { toggleFavorite } from "@/store/campers/campersSlice";
import { selectIsFavorite } from "@/store/campers/campersSelectors";
import styles from "./CamperCard.module.css";

interface CamperCardProps {
  camper: Camper;
}

export default function CamperCard({ camper }: CamperCardProps) {
  const dispatch = useAppDispatch();
  const isFavorite = useAppSelector(selectIsFavorite(camper.id));

  const imageUrl = camper.gallery[0]?.thumb ?? "/placeholder.webp";

  return (
    <li className={styles.card}>
      <Image
        src={imageUrl}
        alt={camper.name}
        width={292}
        height={320}
        className={styles.image}
      />

      <div className={styles.content}>
        <div className={styles.top}>
          <h2 className={styles.title}>{camper.name}</h2>

          <div className={styles.priceWrap}>
            <p className={styles.price}>€{camper.price.toFixed(2)}</p>

            <button
              type="button"
              className={`${styles.favorite} ${
                isFavorite ? styles.favoriteActive : ""
              }`}
              onClick={() => dispatch(toggleFavorite(camper.id))}
              aria-label="Add to favorites"
            >
              ♥
            </button>
          </div>
        </div>

        <div className={styles.meta}>
          <span>⭐ {camper.rating} ({camper.reviews.length} Reviews)</span>
          <span>{camper.location}</span>
        </div>

        <p className={styles.description}>{camper.description}</p>

        <ul className={styles.features}>
          <li>{camper.transmission}</li>
          <li>{camper.engine}</li>
          {camper.AC && <li>AC</li>}
          {camper.kitchen && <li>Kitchen</li>}
          {camper.bathroom && <li>Bathroom</li>}
        </ul>

        <Link href={`/catalog/${camper.id}`} target="_blank">
          <Button>Show more</Button>
        </Link>
      </div>
    </li>
  );
}