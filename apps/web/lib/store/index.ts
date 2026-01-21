// ============================================
// Store Exports
// ============================================

// Store
export { store, type RootState, type AppDispatch } from "./store";

// Hooks
export { useAppDispatch, useAppSelector } from "./hooks";

// Auth slice
export {
  setCredentials,
  setTokens,
  setUser,
  logout,
  setLoading,
  selectCurrentUser,
  selectIsAuthenticated,
  selectIsLoading,
  selectAccessToken,
  selectUserRole,
} from "./slices/authSlice";

// UI slice
export {
  toggleSidebar,
  setSidebarOpen,
  toggleMobileMenu,
  setMobileMenuOpen,
  setTheme,
  openModal,
  closeModal,
  showToast,
  hideToast,
  selectSidebarOpen,
  selectMobileMenuOpen,
  selectTheme,
  selectModal,
  selectToast,
} from "./slices/uiSlice";

// API hooks
export {
  useLoginMutation,
  useRegisterMutation,
  useLogoutMutation,
  useGetMeQuery,
  useRefreshTokenMutation,
} from "./api/authApi";

export {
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
} from "./api/usersApi";
