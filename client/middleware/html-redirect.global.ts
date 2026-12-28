export default defineNuxtRouteMiddleware((to) => {
  if (to.path.endsWith('.html')) {
    const target = to.path === '/index.html' ? '/' : to.path.slice(0, -5)
    return navigateTo({ path: target, query: to.query, hash: to.hash }, { redirectCode: 301 })
  }
})
