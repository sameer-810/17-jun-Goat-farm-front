import { QueryClient } from "@tanstack/react-query";

/**
 * The app's one query cache. Exported so logout can clear it: otherwise the
 * next person to sign in on this phone (maybe from another farm) would
 * briefly see the previous person's cached goats, bills and people.
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: false, refetchOnWindowFocus: false },
  },
});
