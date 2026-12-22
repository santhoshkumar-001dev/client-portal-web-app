import type { CustomerNotificationType } from "@/types/notification";
import { useLocation } from "react-router-dom";

const useNotificationState = () => {
  const location = useLocation();
  const notificationState: CustomerNotificationType | null =
    location.state?.notify;

  return {
    notificationState,
  };
};

export default useNotificationState;
