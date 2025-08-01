import { Film, Home, Clapperboard, Ghost, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function NotFoundPage() {
  const navigate = useNavigate();
  const [isAnimating, setIsAnimating] = useState(false);

  // Animation trigger for interactive elements
  useEffect(() => {
    setIsAnimating(true);
    const timer = setTimeout(() => setIsAnimating(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  // Floating animation for decorative elements
  const floatingVariants = {
    initial: { y: 0 },
    float: {
      y: [0, -10, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-background to-muted/30 px-4 py-12 text-center">
      {/* Animated background elements */}
      <motion.div
        className="absolute top-1/4 left-10 opacity-10"
        animate={isAnimating ? { scale: 1.2 } : { scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Clapperboard className="w-24 h-24" />
      </motion.div>

      <motion.div
        className="absolute bottom-1/4 right-10 opacity-10"
        animate={isAnimating ? { rotate: 360 } : { rotate: 0 }}
        transition={{ duration: 1 }}
      >
        <Film className="w-24 h-24" />
      </motion.div>

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 max-w-2xl w-full"
      >
        {/* Error code with interactive animation */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center justify-center gap-3 mb-6 cursor-default"
          onClick={() => setIsAnimating(true)}
        >
          <AlertTriangle className="w-10 h-10 text-yellow-500" />
          <span className="text-8xl font-bold bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
            404
          </span>
        </motion.div>

        <h1 className="text-3xl sm:text-4xl font-bold mb-4">
          Halaman Tidak Ditemukan
        </h1>

        <p className="text-lg text-muted-foreground mb-8">
          Sepertinya film yang Anda cari sudah dipindahkan atau tidak tersedia.
          <br />
          Mari kita temukan alternatif lainnya untuk Anda!
        </p>

        {/* Interactive ghost element */}
        <motion.div
          variants={floatingVariants}
          initial="initial"
          animate="float"
          className="mb-8"
        >
          <Ghost className="w-16 h-16 mx-auto text-primary" />
        </motion.div>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-xs mx-auto">
          <Button
            onClick={() => navigate("/dashboard")}
            className="gap-2 shadow-lg hover:shadow-primary/30 transition-all"
            size="lg"
          >
            <Home className="w-5 h-5" />
            Kembali ke Beranda
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
