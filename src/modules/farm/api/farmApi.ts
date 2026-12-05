import { apiClient } from "@api/apiClient";
import { Farm } from "@modules/farm/types";

type FarmResponse = { success: boolean; data: Farm };

export const farmApi = {
  getMine: async (): Promise<Farm> => {
    const res = await apiClient.get<FarmResponse>("/farms/me");
    return res.data.data;
  },
  rename: async (name: string): Promise<Farm> => {
    const res = await apiClient.patch<FarmResponse>("/farms/me", { name });
    return res.data.data;
  },
  newJoinCode: async (): Promise<Farm> => {
    const res = await apiClient.post<FarmResponse>("/farms/me/join-code");
    return res.data.data;
  },
};
