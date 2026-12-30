import { useEffect } from 'react'

const BASE = 'Vasundhara Devi Somarouthu — Software Developer, AI & Full-Stack'

export default function useDocumentTitle(title, description) {
  useEffect(() => {
    document.title = title ? `${title} · Vasundhara Devi Somarouthu` : BASE
    if (description) {
      const meta = document.querySelector('meta[name="description"]')
      const previous = meta?.getAttribute('content')
      meta?.setAttribute('content', description)
      return () => previous && meta?.setAttribute('content', previous)
    }
  }, [title, description])
}
