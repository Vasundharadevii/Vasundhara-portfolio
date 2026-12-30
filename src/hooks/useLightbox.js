import { useState } from 'react'

export default function useLightbox() {
  const [index, setIndex] = useState(null)
  return {
    index,
    open: (i) => setIndex(i),
    close: () => setIndex(null),
    setIndex,
  }
}
