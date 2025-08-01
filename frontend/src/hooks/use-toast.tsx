import { toast as sonnerToast } from "sonner";
import { CustomToast } from "@/components/ui/custom-toast";

type ToastVariant =
  | "default"
  | "success"
  | "error"
  | "warning"
  | "info"
  | "loading";

interface ToastOptions {
  title?: string;
  description?: string;
  duration?: number;
  variant?: ToastVariant;
  action?: React.ReactNode;
}

export function useToast() {
  const toast = (options: ToastOptions) => {
    const {
      title,
      description,
      duration = 5000,
      variant = "default",
      action,
    } = options;

    return sonnerToast.custom(
      (t) => (
        <CustomToast
          id={t}
          title={title}
          description={description}
          variant={variant}
          duration={duration}
          onClose={() => sonnerToast.dismiss(t)}
          action={action}
        />
      ),
      { duration }
    );
  };

  return {
    toast,
    dismiss: sonnerToast.dismiss,
    promise: sonnerToast.promise,
  };
}
