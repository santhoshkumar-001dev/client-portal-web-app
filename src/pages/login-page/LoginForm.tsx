import {
  Box,
  Button,
  Card,
  HStack,
  Input,
  InputGroup,
  Text,
  VStack,
} from "@chakra-ui/react";
import { LuLockKeyhole, LuLogIn, LuHouse } from "react-icons/lu";
import { ColorModeButton } from "@/components/ui/color-mode";
import { useForm } from "react-hook-form";
import { useState } from "react";
import toast from "react-hot-toast";
import { motion } from "motion/react";
import { Field } from "@/components/ui/field";
import { PasswordInput } from "@/components/ui/password-input";
import LogoImage from "@/components/local/LogoImage";
import { CustomerAuthService } from "@/services/allservices.service";
import { useNavigate } from "react-router-dom";
import { isAxiosError } from "axios";
import { useAuthStore } from "@/store/useAuthStrore";

type LoginFormType = {
  openForgotpassword: React.Dispatch<React.SetStateAction<boolean>>;
};

type LoginFormInputs = {
  identifier: string;
  password: string;
};

const PORTAL_SLUG = import.meta.env.VITE_CUSTOMER_PORTAL_SLUG ?? "";

const LoginForm = ({ openForgotpassword }: LoginFormType) => {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormInputs>();

  const [loadingForm, setLoadingForm] = useState(false);

  const onSubmit = async (formdata: LoginFormInputs) => {
    if (!PORTAL_SLUG) {
      toast.error("Customer portal configuration is missing.");
      return;
    }

    setLoadingForm(true);

    try {
      const response = await CustomerAuthService.login({
        portal: PORTAL_SLUG,
        identifier: formdata.identifier.trim(),
        password: formdata.password,
      });

      // Store customer, organization and access token.
      login(response);

      toast.success("Login successful");

      // First login: force password change before accessing portal.
      if (response.mustChangePassword) {
        navigate("/app/mandatory-reset", { replace: true });
        return;
      }

      navigate("/app/customer-portal", { replace: true });
    } catch (error) {
      if (isAxiosError(error)) {
        const message =
          error.response?.data?.message?.message ??
          error.response?.data?.message ??
          "Unable to login. Please check your credentials.";

        toast.error(
          typeof message === "string"
            ? message
            : "Unable to login. Please try again.",
        );
      } else {
        toast.error("Something went wrong. Please try again.");
      }

      console.error("Customer login error:", error);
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
        <Card.Body w="full" h="full">
          <HStack justifyContent="space-between" alignItems="center" mb={4}>
            <LogoImage />
            <ColorModeButton />
          </HStack>

          <VStack gap={0} alignItems="start">
            <Card.Title>Welcome back!</Card.Title>
            <Card.Description>
              Enter your credentials to access your account.
            </Card.Description>
          </VStack>

          <Box mt={4}>
            <form onSubmit={handleSubmit(onSubmit)}>
              <VStack gap={6}>
                <Box w="full">
                  <Field
                    w="full"
                    invalid={!!errors.identifier}
                    label="Flat No / Email / Phone"
                    errorText={errors.identifier?.message}
                  >
                    <InputGroup w="full" startElement={<LuHouse />}>
                      <Input
                        placeholder="Enter your flat number or identifier"
                        {...register("identifier", {
                          required: "Please enter your identifier.",
                        })}
                      />
                    </InputGroup>
                  </Field>
                </Box>

                <Box w="full">
                  <Field
                    w="full"
                    invalid={!!errors.password}
                    label="Password"
                    errorText={errors.password?.message}
                  >
                    <InputGroup w="full" startElement={<LuLockKeyhole />}>
                      <PasswordInput
                        placeholder="Password..."
                        {...register("password", {
                          required: "Please enter your password.",
                        })}
                      />
                    </InputGroup>
                  </Field>
                </Box>

                <Text
                  onClick={() => openForgotpassword(true)}
                  textStyle="sm"
                  textDecoration="underline"
                  w="full"
                  cursor="pointer"
                >
                  Forgot password?
                </Text>

                <Button
                  loading={loadingForm}
                  loadingText="Loading..."
                  w="full"
                  type="submit"
                >
                  Login
                  <LuLogIn />
                </Button>
              </VStack>
            </form>
          </Box>
        </Card.Body>
      </Card.Root>
    </motion.div>
  );
};

export default LoginForm;
