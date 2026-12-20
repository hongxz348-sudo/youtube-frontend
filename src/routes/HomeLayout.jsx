import { useCallback, useState } from "react"
import { Outlet } from "react-router-dom"
import Header from "@/components/layout/Header"

export default function HomeLayout() {
  const [query, setQuery] = useState("")
  const [dark, setDark] = useState(
    () => typeof document !== "undefined" && document.documentElement.classList.contains("dark")
  )
  
  const toggleTheme = useCallback(() => {
    setDark((prev) => {
      const next = !prev
      document.documentElement.classList.toggle("dark", next)
      try {
        localStorage.setItem("graytube_theme", next ? "dark" : "light")
      } catch {
        // storage unavailable — theme still applies for this session
      }
      return next
    })
  }, [])

  const clearQuery = useCallback(() => setQuery(""), [])

  return (
    <div className="min-h-screen bg-base text-ink">
      <Header 
        query={query} 
        onQueryChange={setQuery} 
        dark={dark} 
        onToggleTheme={toggleTheme} 
      />

      <main className="mx-auto w-full max-w-full pt-16">
        <Outlet context={{ query, clearQuery }} />
      </main>
    </div>
  )
}
