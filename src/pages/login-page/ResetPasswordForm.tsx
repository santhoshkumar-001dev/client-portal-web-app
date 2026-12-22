
import { Card, Input, Stack, HStack } from "@chakra-ui/react";
import { Field } from "@/components/ui/field";
import { PasswordInput } from "@/components/ui/password-input";
import { ColorModeButton } from "@/components/ui/color-mode";
import { motion } from "motion/react";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";
import LogoImage from "@/components/local/LogoImage";
import { isAxiosError } from "axios";
import { useNavigate } from "react-router-dom";
import { CustomerAuthService } from "@/services/allservices.service";
import { PASSWORD_REGEX } from "@/types/alltypes.types";
import { useAuthStore } from "@/store/useAuthStrore";

type ResetPasswordFormInputs = {
  newPassword: string;
  confirmPassword: string;
};

const ResetPasswordForm = () => {
  const navigate = useNavigate();

  const customer = useAuthStore((state) => state.customer);
  const updateCustomer = useAuthStore((state) => state.updateCustomer);
  const logout = useAuthStore((state) => state.logout);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ResetPasswordFormInputs>();

  const [loadingForm, setLoadingForm] = useState(false);
  const newPassword = watch("newPassword");

  const onSubmit = async (data: ResetPasswordFormInputs) => {
    if (!customer) {
      toast.error("Customer session not found. Please login again.");
      logout();
      navigate("/auth", { replace: true });
      return;
    }

    setLoadingForm(true);

    try {
      const response = await CustomerAuthService.changePassword({
        newPassword: data.newPassword,
      });

      updateCustomer({
        mustChangePassword: false,
      });

      toast.success(response.message || "Password updated successfully.");

      navigate("/app/customer-portal", { replace: true });
    } catch (error) {
      if (isAxiosError(error)) {
        const message =
          error.response?.data?.message?.message ??
          error.response?.data?.message;

        toast.error(
          typeof message === "string"
            ? message
            : "Unable to update password.",
        );
      } else {
        toast.error("Unable to update password. Please try again.");
      }

      console.error("Change password error:", error);
    } finally {
      setLoadingForm(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.6, ease: "easeInOut" }}
    >
      <Card.Root>
        <Card.Header>
          <HStack justifyContent="space-between" alignItems="center" mb={4}>
            <LogoImage />
            <ColorModeButton />
          </HStack>

          <Card.Title>Update Your Password</Card.Title>
          <Card.Description>
            For your account security, please create a new password before
            continuing to your customer portal.
          </Card.Description>
        </Card.Header>

        <Card.Body>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Stack gap={4} w="full">
              <Field
                invalid={!!errors.newPassword}
                errorText={errors.newPassword?.message}
                label="New Password"
              >
                <PasswordInput
                  placeholder="Enter your new password"
                  {...register("newPassword", {
                    required: "Password is required.",
                    pattern: {
                      value: PASSWORD_REGEX,
                      message:
                        "Password must be 8–64 characters and contain at least one letter and one number.",
                    },
                  })}
                />
              </Field>

              <Field
                invalid={!!errors.confirmPassword}
                errorText={errors.confirmPassword?.message}
                label="Confirm Password"
              >
                <Input
                  type="password"
                  placeholder="Confirm your new password"
                  {...register("confirmPassword", {
                    required: "Confirm password is required.",
                    validate: (value) =>
                      value === newPassword || "Passwords do not match.",
                  })}
                />
              </Field>

              <HStack justifyContent="flex-end">
                <Button
                  loading={loadingForm}
                  loadingText="Updating..."
                  type="submit"
                >
                  Update Password
                </Button>
              </HStack>
            </Stack>
          </form>
        </Card.Body>
      </Card.Root>
    </motion.div>
  );
};

export default ResetPasswordForm;