"use client";

import { useEffect } from "react";
import Container from "@/components/Container/Container";
import CamperDetails from "@/components/CamperDetails/CamperDetails";
import { useAppDispatch, useAppSelector } from "@hooks/useStore";
import { fetchCamperById } from "@/store/campers/campersOperations";
import {
  selectError,
  selectIsLoading,
  selectSelectedCamper,
} from "@/store/campers/campersSelectors";

type CamperDetailsPageProps = {
  params: {
    id: string;
  };
};

export default function CamperDetailsPage({ params }: CamperDetailsPageProps) {
  const dispatch = useAppDispatch();

  const camper = useAppSelector(selectSelectedCamper);
  const isLoading = useAppSelector(selectIsLoading);
  const error = useAppSelector(selectError);

  useEffect(() => {
    dispatch(fetchCamperById(params.id));
  }, [dispatch, params.id]);

  if (isLoading) {
    return (
      <section className="section">
        <Container>
          <p>Loading...</p>
        </Container>
      </section>
    );
  }

  if (error) {
    return (
      <section className="section">
        <Container>
          <p>{error}</p>
        </Container>
      </section>
    );
  }

  if (!camper) {
    return null;
  }

  return (
    <section className="section">
      <Container>
        <CamperDetails camper={camper} />
      </Container>
    </section>
  );
}