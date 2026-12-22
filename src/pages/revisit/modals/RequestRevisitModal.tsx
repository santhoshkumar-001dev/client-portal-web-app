import {
  Button,
  CloseButton,
  HStack,
  Dialog,
  Input,
  Portal,
  Field,
  VStack,
  Textarea,
} from "@chakra-ui/react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useRevisitContext } from "../RevisitPage";
import type { RevisitDataType } from "@/types/alltypes.types";

interface RequestRevisitFormType {
  visitDate: string;
  visitTime: string;
  remarks: string;
}

interface RequestRevisitModalProps {
  closeModal: () => void;
}

const RequestRevisitModal = ({ closeModal }: RequestRevisitModalProps) => {
  const { setRevisitData } = useRevisitContext();
  const [submiting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RequestRevisitFormType>();

  const onSubmit = (data: RequestRevisitFormType) => {
    const newVisit: RevisitDataType = {
      id: crypto.randomUUID(),
      visitNo: Date.now(), // Replace with your actual visit number logic if required
      status: "pending",
      createdBySoftware: true,
      requestedData: {
        visitDate: data.visitDate,
        visitTime: data.visitTime,
        date: data.visitDate,
        time: data.visitTime,
        remarks: data.remarks,
      },
    };

    setRevisitData((prev) => [...prev, newVisit]);

    toast.success("Visit request added successfully.");
    closeModal();
  };

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);

  const formatted = [
    tomorrow.getFullYear(),
    String(tomorrow.getMonth() + 1).padStart(2, "0"),
    String(tomorrow.getDate()).padStart(2, "0"),
  ].join("-");

  return (
    <Dialog.Root
      defaultOpen
      onOpenChange={(details) => !details.open && closeModal()}
      size="lg"
      closeOnEscape={false}
      closeOnInteractOutside={false}
    >
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title>Request Visit</Dialog.Title>
            </Dialog.Header>

            <Dialog.Body>
              <VStack w="full">
                <HStack w="full" alignItems="start">
                  <Field.Root invalid={!!errors.visitDate}>
                    <Field.Label>Visit Date</Field.Label>
                    <Input
                      type="date"
                      min={formatted}
                      {...register("visitDate", {
                        required: "Visit date is required",
                      })}
                    />
                    <Field.ErrorText>
                      {errors.visitDate?.message}
                    </Field.ErrorText>
                  </Field.Root>

                  <Field.Root invalid={!!errors.visitTime}>
                    <Field.Label>Visit Time</Field.Label>
                    <Input
                      type="time"
                      min="09:00"
                      max="17:00"
                      step="900"
                      {...register("visitTime", {
                        required: "Visit time is required",
                        validate: (value) =>
                          (value >= "09:00" && value <= "17:00") ||
                          "Visit time must be between 09:00 AM and 5:00 PM",
                      })}
                    />
                    <Field.ErrorText>
                      {errors.visitTime?.message}
                    </Field.ErrorText>
                  </Field.Root>
                </HStack>

                <Field.Root invalid={!!errors.remarks}>
                  <Field.Label>Remarks</Field.Label>
                  <Textarea
                    placeholder="Please provide any specific details or requests for your visit."
                    {...register("remarks", {
                      required: "Remarks is required",
                      minLength: {
                        value: 15,
                        message: "Minimum 15 characters required",
                      },
                    })}
                  />
                  <Field.HelperText>Min 15 characters</Field.HelperText>
                  <Field.ErrorText>{errors.remarks?.message}</Field.ErrorText>
                </Field.Root>
              </VStack>
            </Dialog.Body>

            <Dialog.Footer>
              <Dialog.ActionTrigger asChild>
                <Button variant="outline">Cancel</Button>
              </Dialog.ActionTrigger>

              <Button
                loading={submiting}
                onClick={handleSubmit(onSubmit, () => {
                  toast.error("Please fill all fields correctly.");
                })}
              >
                Submit
              </Button>
            </Dialog.Footer>

            <Dialog.CloseTrigger asChild>
              <CloseButton size="sm" />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
};

export default RequestRevisitModal;
