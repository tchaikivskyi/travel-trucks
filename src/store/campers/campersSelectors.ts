import type { RootState } from "@store/store";

const ITEMS_PER_PAGE = 4;

export const selectCampers = (state: RootState) => state.campers.items;

export const selectSelectedCamper = (state: RootState) =>
  state.campers.selectedCamper;

export const selectIsLoading = (state: RootState) => state.campers.isLoading;

export const selectError = (state: RootState) => state.campers.error;

export const selectFilters = (state: RootState) => state.campers.filters;

export const selectFavorites = (state: RootState) => state.campers.favorites;

export const selectPage = (state: RootState) => state.campers.page;

export const selectFilteredCampers = (state: RootState) => {
  const { items, filters } = state.campers;

  return items.filter((camper) => {
    const matchesLocation = camper.location
      .toLowerCase()
      .includes(filters.location.toLowerCase());

    const matchesForm = filters.form ? camper.form === filters.form : true;

    const matchesFeatures = filters.features.every(
      (feature) => camper[feature] === true
    );

    return matchesLocation && matchesForm && matchesFeatures;
  });
};

export const selectVisibleCampers = (state: RootState) => {
  const filteredCampers = selectFilteredCampers(state);
  const page = selectPage(state);

  return filteredCampers.slice(0, page * ITEMS_PER_PAGE);
};

export const selectHasMoreCampers = (state: RootState) => {
  return selectVisibleCampers(state).length < selectFilteredCampers(state).length;
};

export const selectIsFavorite = (id: string) => (state: RootState) =>
  state.campers.favorites.includes(id);