import axios from "axios";
import type { Camper, CampersResponse } from "@/types/camper";

const API_URL = "https://66b1f8e71ca8ad33d4f5f63e.mockapi.io";

const campersApi = axios.create({
  baseURL: API_URL,
});

export const getCampers = async (): Promise<CampersResponse> => {
  const { data } = await campersApi.get<CampersResponse>("/campers");
  return data;
};

export const getCamperById = async (id: string): Promise<Camper> => {
  const { data } = await campersApi.get<Camper>(`/campers/${id}`);
  return data;
};