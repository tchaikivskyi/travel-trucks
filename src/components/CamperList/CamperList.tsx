"use client";

import { useEffect } from "react";
import CamperCard from "@/components/CamperCard/CamperCard";
import Button from "@/components/ui/Button/Button";
import { useAppDispatch, useAppSelector } from "@hooks/useStore";
import { fetchCampers } from "@/store/campers/campersOperations";
import { loadMore } from "@/store/campers/campersSlice";
import {
  selectError,
  selectHasMoreCampers,
  selectIsLoading,
  selectVisibleCampers,
} from "@/store/campers/campersSelectors";
import styles from "./CamperList.module.css";

export default function CamperList() {
  const dispatch = useAppDispatch();

  const campers = useAppSelector(selectVisibleCampers);
  const isLoading = useAppSelector(selectIsLoading);
  const error = useAppSelector(selectError);
  const hasMore = useAppSelector(selectHasMoreCampers);

  useEffect(() => {
    dispatch(fetchCampers());
  }, [dispatch]);

  if (isLoading) {
    return <p className={styles.message}>Loading...</p>;
  }

  if (error) {
    return <p className={styles.message}>{error}</p>;
  }

  if (!campers.length) {
    return <p className={styles.message}>No campers found</p>;
  }

  return (
    <div>
      <ul className={styles.list}>
        {campers.map((camper) => (
          <CamperCard key={camper.id} camper={camper} />
        ))}
      </ul>

      {hasMore && (
        <div className={styles.loadMore}>
          <Button variant="secondary" onClick={() => dispatch(loadMore())}>
            Load more
          </Button>
        </div>
      )}
    </div>
  );
}