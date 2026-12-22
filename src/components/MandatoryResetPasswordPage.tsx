import {
  Alert,
  Box,
  Button,
  Dialog,
  Field,
  Portal,
  Stack,
  VStack,
} from "@chakra-ui/react";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import { PasswordInput } from "./ui/password-input";
import toast from "react-hot-toast";
import { isAxiosError } from "axios";
// import { customerPortalAxiosInstance } from "@/lib/axios/crmAxiosInstance";
import { showErrorToast } from "@/utils/HelperFunctions";
import { useAuth } from "@/hooks/AuthProvider";
import { TbLockPassword } from "react-icons/tb";
import { customerPortalAxiosInstance } from "@/lib/axios/crmAxiosInstance";

type ResetPasswordFormInputs = {
  newPassword: string;
  confirmPassword: string;
};

const MandatoryResetPasswordPage = () => {
  const { setUser } = useAuth();
  const navigate = useNavigate();
  const ref = useRef<HTMLInputElement | null>(null);
  const [submitLoading, setSubmitLoading] = useState(false);

  const { isLoggedIn, user } = useAuth();
  console.log("user: ", user);
  console.log("isLoggedIn: ", isLoggedIn);

  const {
    register,
    handleSubmit,
    formState: { errors },
    // watch,
    getValues,
  } = useForm<ResetPasswordFormInputs>();

  // const newPassword = watch("newPassword");

  const onSubmit = async (data: ResetPasswordFormInputs) => {
    setSubmitLoading(true);
    try {
      const response = await customerPortalAxiosInstance.put(`reset-password`, {
        password: data.newPassword,
        confirmPassword: data.confirmPassword,
        email: user?.email,
        project: user?.project,
      });
      console.log("response: ", response);

      setUser((prev) => (prev ? { ...prev, ...response?.data?.user } : null));

      toast.success("Password reset successful!");

      navigate("/"); // Redirect to login page after success
    } catch (error) {
      if (isAxiosError(error)) {
        toast.error(error.response?.data?.message);
      } else {
        showErrorToast(error);
      }
      // toast.error(error.response?.data?.message || "Error resetting password");
      console.error(error);
    } finally {
      setSubmitLoading(false);
    }
  };

  //   Dialog
  return (
    <Box
      h={"svh"}
      w={"svw"}
      bgSize="cover"
      bgPos={"center"}
      bgImage={`linear-gradient(to left,#13101052,#131010e6),url("https://www.chennaiproperties.com/projectsgallery/3966/gallery/Sidharth_Crown_1.jpeg")`}
    >
      <Dialog.Root
        open
        closeOnInteractOutside={false}
        closeOnEscape={false}
        placement={{ base: "center", md: "top" }}
        initialFocusEl={() => ref.current}
      >
        <Portal>
          <Dialog.Backdrop backdropFilter={"blur(3px)"} />
          <Dialog.Positioner p={2}>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Dialog.Content>
                <Dialog.Header>
                  <VStack justifyContent={"start"} alignItems={"start"}>
                    <Dialog.Title>Reset Password</Dialog.Title>
                    <Dialog.Description>
                      Welcome to Sidharth Housing Customer Family!, Please Reset
                      Your Password To Continue...
                    </Dialog.Description>
                  </VStack>
                </Dialog.Header>
                <Dialog.Body pb="4">
                  <Stack gap="4">
                    <Alert.Root
                      status="warning"
                      borderStartWidth="4px"
                      borderStartColor="colorPalette.solid"
                    >
                      {/* <Alert.Indicator /> */}
                      <TbLockPassword size={24} />

                      <VStack gap={0} alignItems={"start"}>
                        <Alert.Title fontWeight={600}>
                          Password Reset Required!
                        </Alert.Title>
                        <Alert.Description>
                          Please set a new password to continue using the App.
                        </Alert.Description>
                      </VStack>
                    </Alert.Root>
                    {/* New Password Field */}
                    <Field.Root required invalid={!!errors.newPassword}>
                      <Field.Label>
                        New Password <Field.RequiredIndicator />
                      </Field.Label>
                      <PasswordInput
                        {...register("newPassword", {
                          required: "Password is required!",
                          minLength: {
                            value: 6,
                            message:
                              "Password must be at-least 6 characters long",
                          },
                          // pattern: {
                          //   value:
                          //     /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                          //   message:
                          //     "Password must be at least 8 characters long, include a letter, a number, and a special character",
                          // },
                        })}
                        type="password"
                        placeholder="Enter your new password"
                      />
                      <Field.ErrorText>
                        {errors.newPassword?.message}
                      </Field.ErrorText>
                    </Field.Root>

                    {/* Confirm Password */}
                    <Field.Root required invalid={!!errors.confirmPassword}>
                      <Field.Label>
                        Confirm Password <Field.RequiredIndicator />
                      </Field.Label>

                      <PasswordInput
                        {...register("confirmPassword", {
                          required: "Confirm password is required!",
                          validate: (value) =>
                            value === getValues("newPassword") ||
                            "Passwords do not match",
                        })}
                        type="password"
                        placeholder="Confirm your new password"
                      />
                      <Field.ErrorText>
                        {errors.confirmPassword?.message}
                      </Field.ErrorText>
                    </Field.Root>
                  </Stack>
                </Dialog.Body>
                <Dialog.Footer>
                  <Button
                    loading={submitLoading}
                    type="submit"
                    loadingText={"Submiting..."}
                  >
                    Save
                  </Button>
                </Dialog.Footer>
              </Dialog.Content>
            </form>
          </Dialog.Positioner>
        </Portal>
      </Dialog.Root>
    </Box>
  );
};

export default MandatoryResetPasswordPage;
