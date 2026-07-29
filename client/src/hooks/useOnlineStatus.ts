import { useEffect, useState } from "react";
import { toast } from "sonner";

/** Detect online/offline and show a friendly toast on status change */
export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== "undefined" ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      toast.success("You're back online");
    };
    const handleOffline = () => {
      setIsOnline(false);
      toast.info("You're offline — favorites and cached recipes are still available");
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return isOnline;
}
