const PROFILE_KEY = 'ramzy-vd-profile'

export const getProfile = () => {
  const stored = localStorage.getItem(PROFILE_KEY)
  if (stored) return JSON.parse(stored)
  return { name: 'RAMZY Viewer', email: 'viewer@ramzyvd.com', plan: 'Premium 4K', downloads: 'Official sources' }
}

export const saveProfile = (profile) => {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile))
  return profile
}
