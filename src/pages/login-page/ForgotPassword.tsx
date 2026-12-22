import {
  ButtonGroup,
  EmptyState,
  HStack,
  Icon,
  Input,
  VStack,
} from "@chakra-ui/react";
import {
  DialogBody,
  DialogContent,
  DialogHeader,
  DialogRoot,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field } from "@/components/ui/field";
import { InputGroup } from "@chakra-ui/react";
import { LuMail, LuMailCheck } from "react-icons/lu";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { isAxiosError } from "axios";
import { CustomerAuthService } from "@/services/allservices.service";
import { Button } from "@/components/ui/button";
import { PASSWORD_REGEX } from "@/types/alltypes.types";

type ForgotPasswordType = {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

type ForgotPasswordFormInputs = {
  identifier: string;
  otp: string;
  newPassword: string;
  confirmPassword: string;
};

const PORTAL_SLUG = import.meta.env.VITE_CUSTOMER_PORTAL_SLUG ?? "";

const ForgotPassword = ({ open, setOpen }: ForgotPasswordType) => {
  const [step, setStep] = useState<"request" | "reset" | "success">("request");
  const [loading, setLoading] = useState(false);
  const [resendAfter, setResendAfter] = useState(0);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    getValues,
    formState: { errors },
  } = useForm<ForgotPasswordFormInputs>();

  const newPassword = watch("newPassword");

  useEffect(() => {
    if (!resendAfter) return;

    const interval = window.setInterval(() => {
      setResendAfter((current) => Math.max(0, current - 1));
    }, 1000);

    return () => window.clearInterval(interval);
  }, [resendAfter > 0]);

  useEffect(() => {
    if (open) {
      reset();
      setStep("request");
      setResendAfter(0);
    }
  }, [open, reset]);

  const closeModal = () => {
    reset();
    setStep("request");
    setResendAfter(0);
    setOpen(false);
  };

  const requestOtp = async () => {
    if (!PORTAL_SLUG) {
      toast.error("Customer portal configuration is missing.");
      return;
    }

    const identifier = getValues("identifier").trim();

    setLoading(true);

    try {
      const response = await CustomerAuthService.requestOtp({
        portal: PORTAL_SLUG,
        identifier,
        purpose: "RESET_PASSWORD",
      });

      setResendAfter(response.resendAfterSeconds);
      setStep("reset");

      toast.success(response.message || "OTP request submitted.");
    } catch (error) {
      showRequestError(error);
    } finally {
      setLoading(false);
    }
  };

  const resetPassword = async (data: ForgotPasswordFormInputs) => {
    if (!PORTAL_SLUG) {
      toast.error("Customer portal configuration is missing.");
      return;
    }

    setLoading(true);

    try {
      const response = await CustomerAuthService.resetPassword({
        portal: PORTAL_SLUG,
        identifier: data.identifier.trim(),
        otp: data.otp.trim(),
        newPassword: data.newPassword,
      });

      toast.success(response.message || "Password reset successful.");
      setStep("success");
    } catch (error) {
      showRequestError(error);
    } finally {
      setLoading(false);
    }
  };

  const resendOtp = async () => {
    if (resendAfter > 0 || loading) return;
    await requestOtp();
  };

  return (
    <DialogRoot
      open={open}
      onOpenChange={(value) => {
        if (!value.open) closeModal();
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {step === "success" ? "Password Reset" : "Forgot Password?"}
          </DialogTitle>
        </DialogHeader>

        <DialogBody>
          {step === "request" && (
            <form onSubmit={handleSubmit(requestOtp)}>
              <VStack gap={5} w="full">
                <Field
                  w="full"
                  label="Flat No / Email / Phone"
                  invalid={!!errors.identifier}
                  errorText={errors.identifier?.message}
                >
                  <InputGroup w="full" startElement={<LuMail />}>
                    <Input
                      placeholder="Enter your registered identifier"
                      {...register("identifier", {
                        required: "Please enter your registered identifier.",
                      })}
                    />
                  </InputGroup>
                </Field>

                <HStack justifyContent="flex-end" w="full">
                  <Button type="button" variant="outline" onClick={closeModal}>
                    Cancel
                  </Button>
                  <Button type="submit" loading={loading}>
                    Request OTP
                  </Button>
                </HStack>
              </VStack>
            </form>
          )}

          {step === "reset" && (
            <form onSubmit={handleSubmit(resetPassword)}>
              <VStack gap={4} w="full">
                <Field
                  w="full"
                  label="OTP"
                  invalid={!!errors.otp}
                  errorText={errors.otp?.message}
                >
                  <Input
                    placeholder="Enter OTP"
                    maxLength={6}
                    {...register("otp", {
                      required: "Please enter the OTP.",
                    })}
                  />
                </Field>

                <Field
                  w="full"
                  label="New Password"
                  invalid={!!errors.newPassword}
                  errorText={errors.newPassword?.message}
                >
                  <Input
                    type="password"
                    placeholder="Enter new password"
                    {...register("newPassword", {
                      required: "Please enter a new password.",
                      pattern: {
                        value: PASSWORD_REGEX,
                        message:
                          "Password must be 8–64 characters and contain at least one letter and one number.",
                      },
                    })}
                  />
                </Field>

                <Field
                  w="full"
                  label="Confirm Password"
                  invalid={!!errors.confirmPassword}
                  errorText={errors.confirmPassword?.message}
                >
                  <Input
                    type="password"
                    placeholder="Confirm new password"
                    {...register("confirmPassword", {
                      required: "Please confirm your password.",
                      validate: (value) =>
                        value === newPassword || "Passwords do not match.",
                    })}
                  />
                </Field>

                <HStack justifyContent="space-between" w="full">
                  <Button
                    type="button"
                    variant="outline"
                    disabled={loading || resendAfter > 0}
                    onClick={resendOtp}
                  >
                    {resendAfter > 0
                      ? `Resend in ${resendAfter}s`
                      : "Resend OTP"}
                  </Button>

                  <Button type="submit" loading={loading}>
                    Reset Password
                  </Button>
                </HStack>
              </VStack>
            </form>
          )}

          {step === "success" && (
            <EmptyState.Root size="lg">
              <EmptyState.Content w="full" colorPalette="green">
                <EmptyState.Indicator>
                  <Icon color="green.500">
                    <LuMailCheck />
                  </Icon>
                </EmptyState.Indicator>

                <VStack textAlign="center">
                  <EmptyState.Title>
                    Password Reset Successfully!
                  </EmptyState.Title>
                  <EmptyState.Description>
                    Your password has been updated. You can now log in using
                    your new password.
                  </EmptyState.Description>
                </VStack>

                <ButtonGroup size="sm">
                  <Button onClick={closeModal}>Back to Login</Button>
                </ButtonGroup>
              </EmptyState.Content>
            </EmptyState.Root>
          )}
        </DialogBody>
      </DialogContent>
    </DialogRoot>
  );
};

const showRequestError = (error: unknown) => {
  if (isAxiosError(error)) {
    const message =
      error.response?.data?.message?.message ?? error.response?.data?.message;

    toast.error(
      typeof message === "string"
        ? message
        : "Something went wrong. Please try again.",
    );
  } else {
    toast.error("Something went wrong. Please try again.");
  }

  console.error(error);
};

export default ForgotPassword;
