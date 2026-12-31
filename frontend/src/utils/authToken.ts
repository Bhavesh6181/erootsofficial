const tokenKey = 'eroots-token'
export const getAuthToken = () => sessionStorage.getItem(tokenKey) || localStorage.getItem(tokenKey)
export const clearAuthToken = () => {
  sessionStorage.removeItem(tokenKey)
  localStorage.removeItem(tokenKey)
}
export const saveAuthToken = (token: string, remember = true) => {
  clearAuthToken()
  const storage = remember ? localStorage : sessionStorage
  storage.setItem(tokenKey, token)
}
