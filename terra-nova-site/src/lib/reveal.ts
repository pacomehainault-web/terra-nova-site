/**
 * Apparitions discrètes : un élément marqué data-reveal reçoit .is-in la
 * première fois qu'il entre à l'écran, et le CSS fait le reste. Une seule fois,
 * jamais rejoué en remontant.
 */
export function watchReveals(root: ParentNode = document) {
  const showAll = () =>
    root.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-in'))

  if (!('IntersectionObserver' in window)) {
    showAll()
    return () => {}
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        e.target.classList.add('is-in')
        io.unobserve(e.target)
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  )
  const watch = () =>
    root.querySelectorAll('[data-reveal]:not(.is-in)').forEach((el) => io.observe(el))
  watch()
  const mo = new MutationObserver(watch)
  mo.observe(document.body, { childList: true, subtree: true })
  return () => {
    mo.disconnect()
    io.disconnect()
  }
}
