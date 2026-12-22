
import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

import { Button } from "@/components/ui/button";
import { CloseButton } from "@/components/ui/close-button";
import type { RevisitDataType } from "@/types/alltypes.types";

import {
  Alert,
  Dialog,
  Field,
  Portal,
  Textarea,
} from "@chakra-ui/react";

import { useRevisitContext } from "../RevisitPage";

interface CancelRevisitFormType {
  remarks: string;
}

const CancelRevisitModal = ({
  data: visitData,
  closeModal,
}: {
  data: RevisitDataType;
  closeModal: () => void;
}) => {
  const { setRevisitData } = useRevisitContext();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CancelRevisitFormType>();

  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (formData: CancelRevisitFormType) => {
    try {
      setSubmitting(true);

      setRevisitData((prev) =>
        prev.map((visit) =>
          visit.id === visitData.id
            ? {
                ...visit,
                status: "cancelled",
                cancelledData: {
                  remarks: formData.remarks,
                  cancelledBy: "You",
                },
              }
            : visit,
        ),
      );

      toast.success("Visit request cancelled successfully.");
      closeModal();
    } catch {
      toast.error("Unable to cancel the visit request.");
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
                  This action cannot be undone. Do You Want to Cancel the Visit
                  Request?
                </Alert.Title>
              </Alert.Root>

              <Field.Root invalid={!!errors.remarks}>
                <Field.Label>Remarks</Field.Label>

                <Textarea
                  placeholder="Please provide any specific details for your cancellation."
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
                <Button variant="outline">Close</Button>
              </Dialog.ActionTrigger>

              <Button
                loading={submitting}
                onClick={handleSubmit(onSubmit)}
              >
                Cancel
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

export default CancelRevisitModal;
