// Minimal IntersectionObserver-based replacement for the AOS library.
// Applies the animations declared in data-aos attributes when elements
// enter the viewport. Supported: fade, fade-up, fade-down, fade-left, fade-right.

const ANIMATIONS: Record<string, string> = {
  fade: 'aos-fade',
  'fade-up': 'aos-fade-up',
  'fade-down': 'aos-fade-down',
  'fade-left': 'aos-fade-left',
  'fade-right': 'aos-fade-right',
}

export function initAos(root: ParentNode = document): void {
  if (typeof IntersectionObserver === 'undefined') return

  const elements = Array.from(root.querySelectorAll<HTMLElement>('[data-aos]'))
  if (elements.length === 0) return

  for (const el of elements) {
    const animationName = ANIMATIONS[el.dataset.aos ?? ''] ?? 'aos-fade'
    const once = el.dataset.aosOnce !== 'false'
    const duration = Number(el.dataset.aosDuration ?? 500)
    const delay = Number(el.dataset.aosDelay ?? 0)

    if (duration) el.style.animationDuration = `${duration}ms`
    if (delay) el.style.animationDelay = `${delay}ms`

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          el.classList.add('aos-animated', animationName)
          if (once) observer.disconnect()
        }
      },
      { threshold: 0 },
    )
    observer.observe(el)
  }
}
