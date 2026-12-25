import { useState } from "react";
import { Loader2, Save, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function CategoryDialog({
  category,
  isSaving,
  onClose,
  onSubmit,
}) {
  const [name, setName] = useState(category?.name || "");
  const [description, setDescription] = useState(
    category?.description || "",
  );

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({
      name: name.trim(),
      description: description.trim(),
    });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close category dialog"
        onClick={onClose}
        disabled={isSaving}
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
      />
      <div className="relative w-full max-w-md rounded-2xl border border-line bg-surface p-5 shadow-2xl sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-ink">
              {category ? "Update category" : "Create category"}
            </h2>
            <p className="mt-1 text-sm text-ink-soft">
              {category
                ? "Change this category's details."
                : "Add a new category for videos."}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isSaving}
            aria-label="Close"
            className="rounded-lg p-2 text-ink-soft hover:bg-surface-strong hover:text-ink"
          >
            <X className="size-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="category-name"
              className="mb-2 block text-sm font-medium text-ink"
            >
              Name
            </label>
            <Input
              id="category-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Category name"
              maxLength={100}
              required
              disabled={isSaving}
              autoFocus
            />
          </div>

          <div>
            <label
              htmlFor="category-description"
              className="mb-2 block text-sm font-medium text-ink"
            >
              Description
            </label>
            <textarea
              id="category-description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Describe this category"
              maxLength={500}
              disabled={isSaving}
              className="min-h-24 w-full resize-y rounded-lg border border-line bg-base px-3.5 py-2 text-sm text-ink outline-none transition-colors placeholder:text-ink-soft focus:border-ink focus:ring-2 focus:ring-primary/15 disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={isSaving}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSaving || !name.trim()}>
              {isSaving ? (
                <Loader2 className="animate-spin" />
              ) : (
                <Save />
              )}
              {category ? "Update category" : "Create category"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
