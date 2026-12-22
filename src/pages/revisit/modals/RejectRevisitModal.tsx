import { Button } from "@/components/ui/button";
import { CloseButton } from "@/components/ui/close-button";
import { useAuth } from "@/hooks/AuthProvider";
import { customerPortalAxiosInstance } from "@/lib/axios/crmAxiosInstance";
import type { BACKEND_VISIT_KEYS, RevisitDataType } from "@/types/revisit";
import type { BookingsTabData, ErrorToastType } from "@/utils/crmTypes";
import { RevisitformatterFunc, showErrorToast } from "@/utils/HelperFunctions";
import { Alert, Dialog, Field, Portal, Textarea } from "@chakra-ui/react";
import { useState } from "react";

import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useRevisitContext } from "../RevisitPage";
import { useBookingData } from "@/hooks/BookingDataProvider";

interface RejectRevisitFormType {
  remarks: string;
}
const RejectRevisitModal = ({
  data: visitData,
  closeModal,
}: {
  data: RevisitDataType;
  closeModal: () => void;
}) => {
  const { updateBookingData } = useBookingData();
  const { setRevisitData } = useRevisitContext();
  const { token } = useAuth();

  const [submitting, setSubmitting] = useState<boolean>(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RejectRevisitFormType>();

  const onSubmit = async (data: RejectRevisitFormType) => {
    try {
      setSubmitting(true);

      const dataToSend = {
        userAuthtoken: token,
        remarks: data.remarks,
      };

      const response = await customerPortalAxiosInstance.patch<{
        bookingData: BookingsTabData;
        message: string;
        success: boolean;
        visitData: BACKEND_VISIT_KEYS;
      }>(`/visit/reject/${visitData.token}`, dataToSend);
      if (response.data.success) {
        console.log(response);

        // Success Block
        toast.success(response.data.message);

        // TODO: Set Booking Tab Data
        const formatted: RevisitDataType = RevisitformatterFunc(
          response.data.visitData,
        );
        setRevisitData((prev) =>
          prev.map((d) => (d.token == formatted.token ? formatted : d)),
        );
        updateBookingData(response.data.bookingData);
        closeModal();
      }
    } catch (err) {
      showErrorToast(err as ErrorToastType);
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
                  This action cannot be undone. Do You Want to Reject the Visit
                  Request?
                </Alert.Title>
              </Alert.Root>

              {/* <Separator orientation={"horizontal"} /> */}
              {/* Textarea */}
              <Field.Root invalid={!!errors.remarks}>
                <Field.Label>Remarks</Field.Label>
                <Textarea
                  placeholder="Please provide any specific details for your rejection."
                  {...register("remarks", {
                    required: "Remarks is required",
                  })}
                />
                {/* <Field.HelperText>A short description of yourself</Field.HelperText> */}
                <Field.ErrorText>{errors.remarks?.message}</Field.ErrorText>
              </Field.Root>
            </Dialog.Body>
            <Dialog.Footer>
              <Dialog.ActionTrigger asChild>
                <Button variant="outline">Cancel</Button>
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
