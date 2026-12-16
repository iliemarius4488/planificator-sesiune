import { useEffect, useState } from 'react'

// Ca useState, dar valoarea rămâne salvată în browser.
export function useStored(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? initial
    } catch {
      return initial
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // stocare indisponibilă: aplicația merge, dar nu salvează
    }
  }, [key, value])
  return [value, setValue]
}
