import { useEffect, useState } from "react";
import { Check, X, AlertTriangle, Info, Loader2 } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const toastVariants = cva(
  "relative w-full flex items-center gap-4 p-2 px-8 pb-3 rounded-sm shadow-lg border border-border/20 overflow-hidden backdrop-blur-sm",
  {
    variants: {
      variant: {
        default: "bg-background/80 text-foreground",
        success:
          "bg-emerald-500/10 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-100 border-emerald-500/20 dark:border-emerald-800",
        error:
          "bg-rose-500/10 dark:bg-rose-900/30 text-rose-600 dark:text-rose-100 border-rose-500/20 dark:border-rose-800",
        warning:
          "bg-amber-500/10 dark:bg-amber-900/30 text-amber-600 dark:text-amber-100 border-amber-500/20 dark:border-amber-800",
        info: "bg-blue-500/10 dark:bg-blue-900/30 text-blue-600 dark:text-blue-100 border-blue-500/20 dark:border-blue-800",
        loading: "bg-background/80 text-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

interface ToastProps extends VariantProps<typeof toastVariants> {
  id: string | number;
  title?: string;
  description?: string;
  duration?: number;
  onClose?: () => void;
  action?: React.ReactNode;
}

const icons = {
  success: <Check className="h-5 w-5" />,
  error: <X className="h-5 w-5" />,
  warning: <AlertTriangle className="h-5 w-5" />,
  info: <Info className="h-5 w-5" />,
  loading: <Loader2 className="h-5 w-5 animate-spin" />,
  default: null,
};

export function CustomToast({
  title,
  description,
  variant = "default",
  duration = 5000,
  onClose,
  action,
}: ToastProps) {
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    if (variant === "loading") return;

    const interval = 10;
    const totalSteps = duration / interval;
    const step = 100 / totalSteps;

    const timer = setInterval(() => {
      setProgress((prev) => Math.max(0, prev - step));
    }, interval);

    return () => clearInterval(timer);
  }, [duration, variant]);

  useEffect(() => {
    if (progress <= 0) {
      onClose?.();
    }
  }, [progress, onClose]);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: 50 }}
      transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
      className={cn(toastVariants({ variant }))}
    >
      {variant && (
        <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-background/50">
          {icons[variant]}
        </div>
      )}

      <div className="flex-1 space-y-1">
        {title && <p className="font-medium text-sm">{title}</p>}
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
      </div>

      {action && <div className="flex-shrink-0">{action}</div>}

      <button
        onClick={onClose}
        className="absolute cursor-pointer top-1 right-1 p-1 rounded-full opacity-70 hover:opacity-100 transition-opacity hover:bg-foreground/5"
      >
        <X className="h-4 w-4" />
      </button>

      {variant !== "loading" && (
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-current/10">
          <motion.div
            className="h-full bg-current"
            initial={{ width: "100%" }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>
      )}
    </motion.div>
  );
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  return (
    <AnimatePresence>
      <div className="fixed bottom-4 right-4 z-50 space-y-3 w-full max-w-xs">
        {children}
      </div>
    </AnimatePresence>
  );
}
