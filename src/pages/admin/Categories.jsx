import { useMemo, useState } from "react";
import {
  FolderTree,
  Pencil,
  Plus,
  Search,
  Trash2,
} from "lucide-react";

import CategoryDialog from "@/components/admin/CategoryDialog";
import { TableSkeleton } from "@/components/admin/AdminSkeleton";
import ScrollReveal from "@/components/shared/ScrollReveal";
import DeleteCategoryDialog from "@/components/admin/DeleteCategoryDialog";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import useAdminCategories from "@/hooks/admin/useAdminCategories";
import formatDate from "@/utils/formatDate";

const getApiErrorMessage = (error, fallback) =>
  error.response?.data?.message || fallback;

const Categories = () => {
  const [query, setQuery] = useState("");
  const [dialogCategory, setDialogCategory] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const {
    categories,
    isLoading,
    error,
    createCategory,
    updateCategory,
    deleteCategory,
  } = useAdminCategories();

  const filteredCategories = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    if (!keyword) return categories;

    return categories.filter(
      (category) =>
        category.name.toLowerCase().includes(keyword) ||
        category.description?.toLowerCase().includes(keyword),
    );
  }, [categories, query]);

  const openCreateDialog = () => {
    setDialogCategory(null);
    setDialogOpen(true);
  };

  const openUpdateDialog = (category) => {
    setDialogCategory(category);
    setDialogOpen(true);
  };

  const handleSubmit = async (request) => {
    try {
      setIsSaving(true);
      if (dialogCategory) {
        await updateCategory(dialogCategory.id, request);
        toast.success("Category updated successfully.");
      } else {
        await createCategory(request);
        toast.success("Category created successfully.");
      }
      setDialogOpen(false);
    } catch (submitError) {
      toast.error(
        getApiErrorMessage(submitError, "Failed to save category."),
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!categoryToDelete) return;

    try {
      setIsDeleting(true);
      await deleteCategory(categoryToDelete.id);
      toast.success("Category deleted successfully.");
      setCategoryToDelete(null);
    } catch (deleteError) {
      toast.error(
        getApiErrorMessage(deleteError, "Failed to delete category."),
      );
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
      <ScrollReveal>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-[#204BFE]">Admin</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Categories
          </h1>
          <p className="mt-2 text-sm text-ink-soft">
            Create, update, and delete video categories.
          </p>
        </div>

        <Button
          
          onClick={openCreateDialog}>
          <Plus />
          Create category
        </Button>
      </div>
      </ScrollReveal>

      <ScrollReveal className="mt-8">
      <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-sm">
        <div className="flex flex-col gap-3 border-b border-line p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <h2 className="font-semibold text-ink">All categories</h2>
            <p className="mt-1 text-xs text-ink-soft">
              {categories.length}{" "}
              {categories.length === 1 ? "category" : "categories"} total
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-soft" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search categories..."
              className="h-10 w-full rounded-lg border border-line bg-base pl-9 pr-3 text-sm text-ink outline-none transition-colors placeholder:text-ink-soft focus:border-primary"
            />
          </div>
        </div>

        {error && (
          <div className="m-4 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-500">
            {error}
          </div>
        )}

        {isLoading ? (
          <TableSkeleton rows={5} />
        ) : filteredCategories.length ? (
          <div className="divide-y divide-line">
            {filteredCategories.map((category) => (
              <div
                key={category.id}
                className="flex flex-col gap-4 p-4 transition-colors hover:bg-base/70 sm:flex-row sm:items-center sm:px-6"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#204BFE]/10 text-[#204BFE]">
                  <FolderTree className="size-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-ink">{category.name}</p>
                  <p className="mt-1 line-clamp-2 text-sm text-ink-soft">
                    {category.description || "No description"}
                  </p>
                  <p className="mt-2 text-xs text-ink-soft">
                    Updated {formatDate(category.updatedAt)}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => openUpdateDialog(category)}
                  >
                    <Pencil />
                    Update
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCategoryToDelete(category)}
                    className="text-red-500 hover:bg-red-500/10 hover:text-red-500"
                  >
                    <Trash2 />
                    Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center px-6 py-16 text-center">
            <div className="flex size-12 items-center justify-center rounded-xl bg-surface-strong text-ink-soft">
              <FolderTree className="size-6" />
            </div>
            <h3 className="mt-4 font-medium text-ink">
              {query ? "No matching categories" : "No categories yet"}
            </h3>
            <p className="mt-1 text-sm text-ink-soft">
              {query
                ? "Try a different search."
                : "Create your first category to get started."}
            </p>
          </div>
        )}
      </div>
      </ScrollReveal>

      {dialogOpen && (
        <CategoryDialog
          key={dialogCategory?.id || "new"}
          category={dialogCategory}
          isSaving={isSaving}
          onClose={() => setDialogOpen(false)}
          onSubmit={handleSubmit}
        />
      )}

      <DeleteCategoryDialog
        category={categoryToDelete}
        open={Boolean(categoryToDelete)}
        isDeleting={isDeleting}
        onClose={() => setCategoryToDelete(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
};

export default Categories;
