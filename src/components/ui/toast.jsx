import { Toast } from "@base-ui/react/toast";
import {
  CircleCheck,
  Info,
  Loader2,
  OctagonX,
  X,
} from "lucide-react";

const toastManager = Toast.createToastManager();

const publish = (type, title, options = {}) => {
  const toastOptions = {
    title,
    type,
    timeout: type === "loading" ? 0 : 1000,
  };

  if (options.id) {
    toastManager.update(options.id, toastOptions);
    return options.id;
  }

  return toastManager.add(toastOptions);
};

const toast = {
  loading: (title) => publish("loading", title),
  success: (title, options) => publish("success", title, options),
  error: (title, options) => publish("error", title, options),
};

const toastIcons = {
  success: <CircleCheck className="size-5 text-emerald-500" />,
  error: <OctagonX className="size-5 text-red-500" />,
  loading: <Loader2 className="size-5 animate-spin text-[#204BFE]" />,
  info: <Info className="size-5 text-[#204BFE]" />,
};

function ToastList() {
  const { toasts } = Toast.useToastManager();

  return toasts.map((item) => (
    <Toast.Root
      key={item.id}
      toast={item}
      className="relative flex w-full items-center gap-3 rounded-xl border border-line bg-surface p-4 shadow-xl shadow-black/10 transition-[opacity,transform] duration-200 data-ending-style:translate-x-4 data-ending-style:opacity-0 data-starting-style:translate-x-4 data-starting-style:opacity-0"
    >
      <Toast.Content className="flex w-full items-center gap-3">
        <div className="shrink-0">
          {toastIcons[item.type] || toastIcons.info}
        </div>
        <div className="min-w-0 flex-1 self-center">
          <Toast.Title className="text-sm font-semibold text-ink" />
          <Toast.Description className="mt-1 text-sm text-ink-soft" />
        </div>
        <Toast.Close
          aria-label="Dismiss notification"
          className="rounded-lg p-1 text-ink-soft transition-colors hover:bg-surface-strong hover:text-ink"
        >
          <X className="size-4" />
        </Toast.Close>
      </Toast.Content>
    </Toast.Root>
  ));
}

function Toaster() {
  return (
    <Toast.Provider toastManager={toastManager}>
      <Toast.Portal>
        <Toast.Viewport className="fixed right-4 top-4 z-[200] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-3 outline-none">
          <ToastList />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  );
}

export { toast, Toaster };
