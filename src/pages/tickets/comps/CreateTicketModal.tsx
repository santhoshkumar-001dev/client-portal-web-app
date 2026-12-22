import { useState } from "react";
import {
  Box,
  Button,
  CloseButton,
  Dialog,
  Field,
  Text,
  Icon,
  Input,
  Portal,
  Textarea,
  VStack,
  HStack,
  FileUpload,
  Spinner,
} from "@chakra-ui/react";

import { LuBadgeInfo, LuX } from "react-icons/lu";
import { HiUpload } from "react-icons/hi";
import { BiSupport } from "react-icons/bi";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

import { useBookingData } from "@/hooks/BookingDataProvider";
import { CustomerPortalService } from "@/services/allservices.service";
import { showErrorToast } from "@/utils/HelperFunctions";

interface AddTicketFormType {
  subject: string;
  description: string;
}

const CreateTicketModal = ({
  onClose,
  onCreated,
}: {
  onClose: () => void;
  onCreated: () => void;
}) => {
  const { selectedBookingId } = useBookingData();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AddTicketFormType>({
    defaultValues: {
      subject: "",
      description: "",
    },
  });

  const [btnLoading, setBtnLoading] = useState(false);
  const [files, setFiles] = useState<File[]>([]);

  const onSubmit = async (data: AddTicketFormType) => {
    if (!selectedBookingId) {
      toast.error("Please select a booking first.");
      return;
    }

    setBtnLoading(true);

    try {
      await CustomerPortalService.createCustomerTicket(selectedBookingId, {
        subject: data.subject.trim(),
        description: data.description.trim(),
        files,
      });

      toast.success("Ticket created successfully!");
      onCreated();
      onClose();
    } catch (error) {
      showErrorToast(error);
    } finally {
      setBtnLoading(false);
    }
  };

  return (
    <Dialog.Root
      size="lg"
      open
      closeOnEscape={false}
      closeOnInteractOutside={false}
    >
      <Portal>
        <Dialog.Backdrop backdropFilter="blur(2px)" />
        <Dialog.Positioner>
          <Dialog.Content rounded="lg" mx={{ base: 2, md: 0 }}>
            <Dialog.Header>
              <HStack>
                <Icon as={BiSupport} size="lg" />
                <Text fontWeight={600} fontSize={20}>
                  Get Support
                </Text>
              </HStack>
            </Dialog.Header>

            <Dialog.Body>
              <Box
                asChild
                display="flex"
                flexDir="column"
                w="full"
                gap={2}
              >
                <form onSubmit={handleSubmit(onSubmit)}>
                  <VStack>
                    <Field.Root invalid={!!errors.subject}>
                      <Field.Label fontSize={13} fontWeight={500}>
                        Subject
                      </Field.Label>
                      <Input
                        {...register("subject", {
                          required: "Subject is required",
                        })}
                        placeholder="Subject..."
                        fontSize={13}
                        bg="gray.50"
                        _dark={{ bg: "gray.700" }}
                      />
                      <Field.ErrorText>
                        {errors.subject?.message}
                      </Field.ErrorText>
                    </Field.Root>

                    <Field.Root invalid={!!errors.description}>
                      <Field.Label fontSize={13} fontWeight={500}>
                        Description
                      </Field.Label>
                      <Textarea
                        {...register("description", {
                          required: "Description is required",
                        })}
                        placeholder="Describe your issue..."
                        height={200}
                        fontSize={13}
                        bg="gray.50"
                        _dark={{ bg: "gray.700" }}
                      />
                      <Field.ErrorText>
                        {errors.description?.message}
                      </Field.ErrorText>
                    </Field.Root>

                    <FileUpload.Root
                      maxFiles={5}
                      accept={[
                        "application/pdf",
                        "application/msword",
                        "image/*",
                      ]}
                      onFileChange={(event) => {
                        setFiles(event.acceptedFiles);
                      }}
                    >
                      <FileUpload.Label fontSize={13} fontWeight={500}>
                        File Attachments (Optional)
                      </FileUpload.Label>

                      <FileUpload.HiddenInput />

                      <FileUpload.Trigger asChild>
                        <Button
                          variant="outline"
                          bg="gray.50"
                          mt={0}
                          _dark={{ bg: "gray.700" }}
                          size="md"
                          w="full"
                        >
                          <HiUpload /> Upload files (Max 5)
                        </Button>
                      </FileUpload.Trigger>

                      <FileUpload.ItemGroup>
                        <FileUpload.Context>
                          {({ acceptedFiles }) =>
                            acceptedFiles.map((file) => (
                              <FileUpload.Item
                                key={`${file.name}-${file.size}`}
                                file={file}
                                p={2}
                              >
                                {file.type.startsWith("image/") ? (
                                  <FileUpload.ItemPreviewImage
                                    w={16}
                                    h={16}
                                  />
                                ) : (
                                  <FileUpload.ItemPreview />
                                )}

                                <FileUpload.ItemName />
                                <FileUpload.ItemSizeText />
                                <FileUpload.ItemDeleteTrigger ml="auto">
                                  <LuX />
                                </FileUpload.ItemDeleteTrigger>
                              </FileUpload.Item>
                            ))
                          }
                        </FileUpload.Context>
                      </FileUpload.ItemGroup>
                    </FileUpload.Root>
                  </VStack>

                  <HStack gap={2} mt={6}>
                    <HStack
                      bg="blue.100"
                      rounded="md"
                      px={4}
                      py={2}
                      flex={1}
                    >
                      <Icon size="sm" as={LuBadgeInfo} />
                      <Text color="gray.800" fontWeight={600} fontSize={12}>
                        Our CRM Team will process this and update you as soon
                        as possible.
                      </Text>
                    </HStack>

                    <Button
                      disabled={btnLoading}
                      type="submit"
                      size="sm"
                      colorPalette="green"
                      variant="solid"
                      rounded="sm"
                      fontWeight={500}
                      px={4}
                    >
                      {btnLoading ? <Spinner /> : "Submit"}
                    </Button>
                  </HStack>
                </form>
              </Box>
            </Dialog.Body>

            <Dialog.CloseTrigger asChild>
              <CloseButton size="sm" onClick={onClose} />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
};

export default CreateTicketModal;