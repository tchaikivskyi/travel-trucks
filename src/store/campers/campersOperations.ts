import { createAsyncThunk } from "@reduxjs/toolkit";
import { getCampers, getCamperById } from "@/api/campers";
import type { Camper, CampersResponse } from "@/types/camper";

export const fetchCampers = createAsyncThunk<
  CampersResponse,
  void,
  { rejectValue: string }
>("campers/fetchAll", async (_, thunkAPI) => {
  try {
    return await getCampers();
  } catch {
    return thunkAPI.rejectWithValue("Failed to fetch campers");
  }
});

export const fetchCamperById = createAsyncThunk<
  Camper,
  string,
  { rejectValue: string }
>("campers/fetchById", async (id, thunkAPI) => {
  try {
    return await getCamperById(id);
  } catch {
    return thunkAPI.rejectWithValue("Failed to fetch camper");
  }
});