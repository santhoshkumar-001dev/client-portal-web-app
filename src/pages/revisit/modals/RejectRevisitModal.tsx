import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

import { Button } from "@/components/ui/button";
import { CloseButton } from "@/components/ui/close-button";

import {
  Alert,
  Dialog,
  Field,
  Portal,
  Textarea,
} from "@chakra-ui/react";

import { useRevisitContext } from "../RevisitPage";
import type { RevisitDataType } from "@/types/alltypes.types";

interface RejectRevisitFormType {
  remarks: string;
}

interface RejectRevisitModalProps {
   data: RevisitDataType;
  closeModal: () => void;
}

const RejectRevisitModal = ({
  data: visitData,
  closeModal,
}: RejectRevisitModalProps) => {
  const { setRevisitData } = useRevisitContext();

  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RejectRevisitFormType>();

  const onSubmit = (formData: RejectRevisitFormType) => {
    try {
      setSubmitting(true);

      setRevisitData((prev) =>
        prev.map((visit) =>
          visit.id === visitData.id
            ? {
                ...visit,
                status: "rejected",
                remarks: formData.remarks,
              }
            : visit,
        ),
      );

      toast.success("Visit request rejected successfully.");
      closeModal();
    } catch {
      toast.error("Unable to reject the visit request.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog.Root
      defaultOpen
      onOpenChange={(details) => !details.open && closeModal()}
      role="alertdialog"
    >
      <Portal>
        <Dialog.Backdrop />

        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title>Are you sure?</Dialog.Title>
            </Dialog.Header>

            <Dialog.Body spaceY={3}>
              <Alert.Root status="warning">
                <Alert.Indicator />
                <Alert.Title>
                  This action cannot be undone. Do you want to reject the
                  visit request?
                </Alert.Title>
              </Alert.Root>

              <Field.Root invalid={!!errors.remarks}>
                <Field.Label>Remarks</Field.Label>

                <Textarea
                  placeholder="Please provide any specific details for your rejection."
                  {...register("remarks", {
                    required: "Remarks is required",
                  })}
                />

                <Field.ErrorText>
                  {errors.remarks?.message}
                </Field.ErrorText>
              </Field.Root>
            </Dialog.Body>

            <Dialog.Footer>
              <Dialog.ActionTrigger asChild>
                <Button variant="outline" disabled={submitting}>
                  Cancel
                </Button>
              </Dialog.ActionTrigger>

              <Button
                loading={submitting}
                colorPalette="red"
                onClick={handleSubmit(onSubmit)}
              >
                Reject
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

export default RejectRevisitModal;