
import { Button } from "@/components/ui/button";
import {
  DialogBody,
  DialogCloseTrigger,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogRoot,
  DialogTitle,
} from "@/components/ui/dialog";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { CustomerAuthService } from "@/services/allservices.service";
import { useAuthStore } from "@/store/useAuthStrore";

interface LogoutModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const LogoutModal = ({
  open,
  onOpenChange,
}: LogoutModalProps) => {
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);

    try {
      await CustomerAuthService.logout();
      toast.success("Logged out successfully.");
    } catch (error) {
      // Clear the local session even if the server request fails.
      console.error("Logout error:", error);
    } finally {
      logout();
      onOpenChange(false);
      setLoading(false);
      navigate("/auth", { replace: true });
    }
  };

  return (
    <DialogRoot open={open} onOpenChange={(value) => onOpenChange(value.open)}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Logout</DialogTitle>
        </DialogHeader>

        <DialogBody>
          <p>Do you want to logout? This action cannot be undone.</p>
        </DialogBody>

        <DialogFooter>
          <Button
            variant="outline"
            disabled={loading}
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>

          <Button loading={loading} onClick={handleLogout}>
            Logout
          </Button>
        </DialogFooter>

        <DialogCloseTrigger />
      </DialogContent>
    </DialogRoot>
  );
};

export default LogoutModal;