// ============================================
// Users API Endpoints
// ============================================

import { baseApi } from "./baseApi";
import type { UpdateUserInput, CreateUserInput } from "@repo/validators";

interface User {
  id: string;
  email: string;
  name: string | null;
  image: string | null;
  role: "ADMIN" | "USER" | "GUEST";
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

interface PaginatedResponse<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
}

interface ApiResponse<T> {
  success: boolean;
  data: T;
  timestamp: string;
}

interface UserQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  role?: "ADMIN" | "USER" | "GUEST";
  sortBy?: "createdAt" | "name" | "email";
  sortOrder?: "asc" | "desc";
}

export const usersApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get all users (Admin)
    getUsers: builder.query<
      ApiResponse<PaginatedResponse<User>>,
      UserQueryParams
    >({
      query: (params) => ({
        url: "/users",
        params,
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.data.data.map(({ id }) => ({
                type: "User" as const,
                id,
              })),
              { type: "User", id: "LIST" },
            ]
          : [{ type: "User", id: "LIST" }],
    }),

    // Get user by ID
    getUser: builder.query<ApiResponse<User>, string>({
      query: (id) => `/users/${id}`,
      providesTags: (result, error, id) => [{ type: "User", id }],
    }),

    // Get current user profile
    getProfile: builder.query<ApiResponse<User>, void>({
      query: () => "/users/profile",
      providesTags: ["User"],
    }),

    // Create user (Admin)
    createUser: builder.mutation<ApiResponse<User>, CreateUserInput>({
      query: (data) => ({
        url: "/users",
        method: "POST",
        body: data,
      }),
      invalidatesTags: [{ type: "User", id: "LIST" }],
    }),

    // Update user profile
    updateProfile: builder.mutation<ApiResponse<User>, UpdateUserInput>({
      query: (data) => ({
        url: "/users/profile",
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["User"],
    }),

    // Update user (Admin)
    updateUser: builder.mutation<
      ApiResponse<User>,
      { id: string; data: UpdateUserInput }
    >({
      query: ({ id, data }) => ({
        url: `/users/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: "User", id }],
    }),

    // Update user role (Admin)
    updateUserRole: builder.mutation<
      ApiResponse<User>,
      { id: string; role: "ADMIN" | "USER" | "GUEST" }
    >({
      query: ({ id, role }) => ({
        url: `/users/${id}/role`,
        method: "PATCH",
        body: { role },
      }),
      invalidatesTags: (result, error, { id }) => [{ type: "User", id }],
    }),

    // Activate user (Admin)
    activateUser: builder.mutation<ApiResponse<User>, string>({
      query: (id) => ({
        url: `/users/${id}/activate`,
        method: "PATCH",
      }),
      invalidatesTags: (result, error, id) => [{ type: "User", id }],
    }),

    // Deactivate user (Admin)
    deactivateUser: builder.mutation<ApiResponse<User>, string>({
      query: (id) => ({
        url: `/users/${id}/deactivate`,
        method: "PATCH",
      }),
      invalidatesTags: (result, error, id) => [{ type: "User", id }],
    }),

    // Delete user (Admin)
    deleteUser: builder.mutation<void, string>({
      query: (id) => ({
        url: `/users/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (result, error, id) => [
        { type: "User", id },
        { type: "User", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useGetUsersQuery,
  useGetUserQuery,
  useGetProfileQuery,
  useCreateUserMutation,
  useUpdateProfileMutation,
  useUpdateUserMutation,
  useUpdateUserRoleMutation,
  useActivateUserMutation,
  useDeactivateUserMutation,
  useDeleteUserMutation,
} = usersApi;
