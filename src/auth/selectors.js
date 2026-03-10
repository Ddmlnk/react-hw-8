export const selectName = state => state.auth.user?.name
export const selectLogging = state=> state.auth.isLoggedIn
export const selectToken= state=> state.auth.token