import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function CategoryChips({ categories, active, onChange }) {
  return (
    <div className="no-scrollbar -mx-3 flex gap-2 overflow-x-auto px-3 py-3 sm:-mx-6 sm:px-6 ">
      {categories.map((cat) => (
        <Button
          key={cat}
          size="sm"
          variant={active === cat ? "chipActive" : "chip"}
          onClick={() => onChange(cat)}
          className={cn("shrink-0 px-4 rounded-2xl cursor-pointer")}
        >
          {cat}
        </Button>
      ))}
    </div>
  )
}
