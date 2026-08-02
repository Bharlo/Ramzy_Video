export const toPath = (path) => `#${path}`

export const getRoute = (hash) => {
  const clean = hash.replace(/^#\/?/, '')
  const [page = 'home', id = ''] = clean.split('/')
  return { page: page || 'home', id }
}
