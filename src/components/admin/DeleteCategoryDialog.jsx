import { Loader2, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function DeleteCategoryDialog({
  category,
  open,
  isDeleting,
  onClose,
  onConfirm,
}) {
  if (!open || !category) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close delete dialog"
        onClick={onClose}
        disabled={isDeleting}
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
      />
      <div className="relative w-full max-w-md rounded-2xl border border-line bg-surface p-5 shadow-2xl sm:p-6">
        <div className="flex items-start gap-4">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-red-500">
            <Trash2 className="size-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-ink">
              Delete category?
            </h2>
            <p className="mt-2 text-sm leading-6 text-ink-soft">
              Delete{" "}
              <span className="font-medium text-ink">{category.name}</span>?
              This action cannot be undone.
            </p>
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isDeleting}
          >
            Cancel
          </Button>
          <Button
            onClick={onConfirm}
            disabled={isDeleting}
            className="bg-red-600 text-white hover:bg-red-700"
          >
            {isDeleting ? (
              <Loader2 className="animate-spin" />
            ) : (
              <Trash2 />
            )}
            Delete category
          </Button>
        </div>
      </div>
    </div>
  );
}
