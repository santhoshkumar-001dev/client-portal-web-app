import type { NotificationType } from "@/types/alltypes.types";
import { useLocation } from "react-router-dom";

const useNotificationState = () => {
  const location = useLocation();
  const notificationState: NotificationType | null =
    location.state?.notify;

  return {
    notificationState,
  };
};

export default useNotificationState;
