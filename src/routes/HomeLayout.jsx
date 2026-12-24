import { useCallback, useState } from "react"
import { Outlet } from "react-router-dom"
import Header from "@/components/layout/Header"
import HomeAside from "@/components/layout/HomeAside"
import { cn } from "@/lib/utils"

export default function HomeLayout() {
  const [query, setQuery] = useState("")
  const [asideOpen, setAsideOpen] = useState(false)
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
    <div className="min-h-dvh bg-base text-ink">
      <Header 
        query={query} 
        onQueryChange={setQuery} 
        dark={dark} 
        onToggleTheme={toggleTheme} 
        onToggleAside={() => setAsideOpen((current) => !current)}
        asideOpen={asideOpen}
      />

      <div className="flex min-h-[calc(100dvh-4rem)] pt-16">
        <HomeAside
          open={asideOpen}
          onClose={() => setAsideOpen(false)}
        />
        <main
          className={cn(
            "min-h-[calc(100dvh-4rem)] min-w-0 flex-1 transition-[margin] duration-200",
            asideOpen ? "md:ml-15 lg:ml-60" : "md:ml-15"
          )}
        >
          <Outlet context={{ query, clearQuery }} />
        </main>
      </div>
    </div>
  )
}
