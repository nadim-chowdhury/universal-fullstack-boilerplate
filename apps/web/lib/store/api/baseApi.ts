// ============================================
// RTK Query Base API
// ============================================

import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { RootState } from "../store";

const baseQueryWithAuth = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api",
  credentials: "include",
  prepareHeaders: (headers, { getState }) => {
    // Get token from auth state
    const token = (getState() as RootState).auth.accessToken;

    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }

    headers.set("Content-Type", "application/json");
    return headers;
  },
});

// Custom base query with token refresh logic
const baseQueryWithReauth: typeof baseQueryWithAuth = async (
  args,
  api,
  extraOptions,
) => {
  let result = await baseQueryWithAuth(args, api, extraOptions);

  // If 401 Unauthorized, try to refresh token
  if (result.error && result.error.status === 401) {
    const state = api.getState() as RootState;
    const refreshToken = state.auth.refreshToken;

    if (refreshToken) {
      // Try to refresh the token
      const refreshResult = await baseQueryWithAuth(
        {
          url: "/auth/refresh",
          method: "POST",
          body: { refreshToken },
        },
        api,
        extraOptions,
      );

      if (refreshResult.data) {
        // Store the new tokens
        const data = refreshResult.data as {
          accessToken: string;
          refreshToken: string;
        };

        api.dispatch({
          type: "auth/setTokens",
          payload: data,
        });

        // Retry the original request
        result = await baseQueryWithAuth(args, api, extraOptions);
      } else {
        // Refresh failed, logout user
        api.dispatch({ type: "auth/logout" });
      }
    }
  }

  return result;
};

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["User", "Auth"],
  endpoints: () => ({}),
});
