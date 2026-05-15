"use client";

import Button from "@/components/ui/Button/Button";
import { useAppDispatch, useAppSelector } from "@hooks/useStore";
import {
  applyFilters,
  resetFilters,
  setFormFilter,
  setLocationFilter,
  toggleFeatureFilter,
} from "@/store/campers/campersSlice";
import { selectFilters } from "@/store/campers/campersSelectors";
import type { CamperFeature, CamperForm } from "@/types/camper";
import styles from "./Filters.module.css";

const equipmentOptions: { label: string; value: CamperFeature }[] = [
  { label: "AC", value: "AC" },
  { label: "Kitchen", value: "kitchen" },
  { label: "Bathroom", value: "bathroom" },
  { label: "TV", value: "TV" },
  { label: "Radio", value: "radio" },
  { label: "Refrigerator", value: "refrigerator" },
];

const vehicleTypes: { label: string; value: CamperForm }[] = [
  { label: "Van", value: "panelTruck" },
  { label: "Fully Integrated", value: "fullyIntegrated" },
  { label: "Alcove", value: "alcove" },
];

export default function Filters() {
  const dispatch = useAppDispatch();
  const filters = useAppSelector(selectFilters);

  return (
    <aside className={styles.filters}>
      <label className={styles.label}>
        Location
        <input
          className={styles.input}
          type="text"
          placeholder="City"
          value={filters.location}
          onChange={(event) => dispatch(setLocationFilter(event.target.value))}
        />
      </label>

      <p className={styles.caption}>Filters</p>

      <div className={styles.group}>
        <h3 className={styles.title}>Vehicle equipment</h3>

        <div className={styles.options}>
          {equipmentOptions.map((option) => {
            const isActive = filters.features.includes(option.value);

            return (
              <button
                key={option.value}
                type="button"
                className={`${styles.option} ${isActive ? styles.active : ""}`}
                onClick={() => dispatch(toggleFeatureFilter(option.value))}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className={styles.group}>
        <h3 className={styles.title}>Vehicle type</h3>

        <div className={styles.options}>
          {vehicleTypes.map((type) => {
            const isActive = filters.form === type.value;

            return (
              <button
                key={type.value}
                type="button"
                className={`${styles.option} ${isActive ? styles.active : ""}`}
                onClick={() =>
                  dispatch(setFormFilter(isActive ? "" : type.value))
                }
              >
                {type.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className={styles.actions}>
        <Button onClick={() => dispatch(applyFilters())}>Search</Button>

        <Button variant="secondary" onClick={() => dispatch(resetFilters())}>
          Reset
        </Button>
      </div>
    </aside>
  );
}