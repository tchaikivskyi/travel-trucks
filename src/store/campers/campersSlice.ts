import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type {
  Camper,
  CamperFeature,
  CamperFilters,
  CamperForm,
} from "@/types/camper";
import { fetchCamperById, fetchCampers } from "./campersOperations";

interface CampersState {
  items: Camper[];
  selectedCamper: Camper | null;
  favorites: string[];
  filters: CamperFilters;
  page: number;
  total: number;
  isLoading: boolean;
  error: string | null;
}

const initialFilters: CamperFilters = {
  location: "",
  form: "",
  features: [],
};

const initialState: CampersState = {
  items: [],
  selectedCamper: null,
  favorites: [],
  filters: initialFilters,
  page: 1,
  total: 0,
  isLoading: false,
  error: null,
};

const campersSlice = createSlice({
  name: "campers",
  initialState,
  reducers: {
    setLocationFilter(state, action: PayloadAction<string>) {
      state.filters.location = action.payload;
    },

    setFormFilter(state, action: PayloadAction<CamperForm | "">) {
      state.filters.form = action.payload;
    },

    toggleFeatureFilter(state, action: PayloadAction<CamperFeature>) {
      const feature = action.payload;
      const isSelected = state.filters.features.includes(feature);

      state.filters.features = isSelected
        ? state.filters.features.filter((item) => item !== feature)
        : [...state.filters.features, feature];
    },

    resetFilters(state) {
      state.filters = initialFilters;
      state.page = 1;
    },

    applyFilters(state) {
      state.page = 1;
    },

    loadMore(state) {
      state.page += 1;
    },

    toggleFavorite(state, action: PayloadAction<string>) {
      const id = action.payload;

      state.favorites = state.favorites.includes(id)
        ? state.favorites.filter((item) => item !== id)
        : [...state.favorites, id];
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchCampers.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchCampers.fulfilled, (state, action) => {
        state.items = action.payload.items;
        state.total = action.payload.total;
        state.isLoading = false;
      })
      .addCase(fetchCampers.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? "Something went wrong";
      })

      .addCase(fetchCamperById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
        state.selectedCamper = null;
      })
      .addCase(fetchCamperById.fulfilled, (state, action) => {
        state.selectedCamper = action.payload;
        state.isLoading = false;
      })
      .addCase(fetchCamperById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? "Something went wrong";
      });
  },
});

export const {
  setLocationFilter,
  setFormFilter,
  toggleFeatureFilter,
  resetFilters,
  applyFilters,
  loadMore,
  toggleFavorite,
} = campersSlice.actions;

export default campersSlice.reducer;