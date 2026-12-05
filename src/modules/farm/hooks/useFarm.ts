import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { farmApi } from "@modules/farm/api/farmApi";
import { Farm } from "@modules/farm/types";
import { useAuthStore } from "@shared/store/useAuthStore";

export const FARM_QUERY_KEY = ["farm", "me"] as const;

/** The signed-in person's farm (name, and join code for owners/managers). */
export const useMyFarm = () => {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  return useQuery({
    queryKey: FARM_QUERY_KEY,
    queryFn: () => farmApi.getMine(),
    enabled: isAuthenticated,
    staleTime: 5 * 60 * 1000,
  });
};

/** The farm's name for documents and messages, with a safe fallback. */
export const useFarmName = (fallback = "Rashtrafarm") => {
  const { data } = useMyFarm();
  return data?.name || fallback;
};

export const useRenameFarm = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (name: string) => farmApi.rename(name),
    onSuccess: (farm: Farm) => qc.setQueryData(FARM_QUERY_KEY, farm),
  });
};

export const useNewJoinCode = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () => farmApi.newJoinCode(),
    onSuccess: (farm: Farm) => qc.setQueryData(FARM_QUERY_KEY, farm),
  });
};
