import { AlertDialog } from "@base-ui/react/alert-dialog";
import { Loader2, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function DeleteVideoDialog({
  video,
  open,
  isDeleting,
  onClose,
  onConfirm,
}) {
  return (
    <AlertDialog.Root
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose();
      }}
    >
      <AlertDialog.Portal>
        <AlertDialog.Backdrop className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <AlertDialog.Popup className="fixed left-1/2 top-1/2 z-[101] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-line bg-surface p-5 shadow-2xl outline-none transition-[opacity,transform] duration-200 data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-starting-style:scale-[0.98] data-starting-style:opacity-0 sm:p-6">
          <div className="flex items-start gap-4">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-red-500">
              <Trash2 className="size-5" />
            </div>
            <div>
              <AlertDialog.Title className="text-lg font-semibold text-ink">
                Delete video?
              </AlertDialog.Title>
              <AlertDialog.Description className="mt-2 text-sm leading-6 text-ink-soft">
                Are you sure you want to delete{" "}
                <span className="font-medium text-ink">
                  {video?.title || "this video"}
                </span>
                ? This action cannot be undone.
              </AlertDialog.Description>
            </div>
          </div>

          <div className="mt-6 flex justify-end gap-3">
            <AlertDialog.Close
              render={<Button variant="outline" disabled={isDeleting} />}
            >
              Cancel
            </AlertDialog.Close>
            <AlertDialog.Close
              render={
                <Button
                  variant="default"
                  disabled={isDeleting}
                  className="bg-red-600 text-white hover:bg-red-700"
                />
              }
              onClick={onConfirm}
            >
              {isDeleting ? <Loader2 className="animate-spin" /> : <Trash2 />}
              Delete video
            </AlertDialog.Close>
          </div>
        </AlertDialog.Popup>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
