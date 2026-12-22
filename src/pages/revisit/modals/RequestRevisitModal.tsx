import { useAuth } from "@/hooks/AuthProvider";
import { useBookingData } from "@/hooks/BookingDataProvider";
import { customerPortalAxiosInstance } from "@/lib/axios/crmAxiosInstance";
import type { BACKEND_VISIT_KEYS, RevisitDataType } from "@/types/revisit";
import type { BookingsTabData, ErrorToastType } from "@/utils/crmTypes";
import { RevisitformatterFunc, showErrorToast } from "@/utils/HelperFunctions";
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

interface RequestRevisitFormType {
  visitDate: string;
  visitTime: string;
  remarks: string;
}

interface RequestRevisitModalProps {
  closeModal: () => void;
}

const RequestRevisitModal = ({ closeModal }: RequestRevisitModalProps) => {
  const { token } = useAuth();
  const { userBookingToken } = useBookingData();
  const { setRevisitData } = useRevisitContext();
  const [submiting, setSubmiting] = useState<boolean>(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RequestRevisitFormType>();

  const onSubmit = async (data: RequestRevisitFormType) => {
    const dataToSend = {
      userAuthtoken: token,
      remarks: data.remarks,
      visitDate: data.visitDate,
      visitTime: data.visitTime,
    };

    setSubmiting(true);
    try {
      const response = await customerPortalAxiosInstance.post<{
        bookingData: BookingsTabData;
        message: string;
        success: boolean;
        visitData: BACKEND_VISIT_KEYS;
      }>(`visit/request/${userBookingToken}`, dataToSend);

      if (response.data.success) {
        console.log(response);
        toast.success(response.data.message);
        const formatted: RevisitDataType = RevisitformatterFunc(
          response.data.visitData,
        );
        // setRevisitData((prev)=>prev.map((d)=>d.token== formatted.token ? formatted : d))
        setRevisitData((prev) => [...prev, formatted]);
        closeModal();
      }
    } catch (err) {
      showErrorToast(err as ErrorToastType);
    } finally {
      setSubmiting(false);
    }
  };

  const tomorrow = new Date();

  tomorrow.setDate(tomorrow.getDate() + 1);

  const formatted = tomorrow.toISOString().split("T")[0];

  return (
    <Dialog.Root
      defaultOpen
      onOpenChange={(details) => !details.open && closeModal()}
      size={"lg"}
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
              <VStack w={"full"}>
                {/* Date And Time */}
                <HStack w={"full"} alignItems={"start"}>
                  <Field.Root invalid={!!errors.visitDate}>
                    <Field.Label>Visit Date</Field.Label>
                    <Input
                      type="date"
                      min={formatted}
                      {...register("visitDate", { required: true })}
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
                        required: true,
                        validate: (value) => {
                          if (!value) return true;

                          if (value < "09:00" || value > "17:00") {
                            return "Visit time must be between 09:00AM To 5:00PM";
                          }

                          return true;
                        },
                      })}
                    />
                    {/* <Field.ErrorText>
                      {errors.visitTime?.message}
                    </Field.ErrorText> */}
                    <Field.HelperText>
                      Visit time must be between 09:00AM To 5:00PM
                    </Field.HelperText>
                  </Field.Root>
                </HStack>
                {/* Textarea */}
                <Field.Root invalid={!!errors.remarks}>
                  <Field.Label>Remarks</Field.Label>
                  <Textarea
                    placeholder="Please provide any specific details or requests for your visit."
                    {...register("remarks", {
                      required: "Remarks is required",
                      minLength: 15,
                    })}
                  />
                  <Field.HelperText>Min 15 characters</Field.HelperText>
                  {/* <Field.HelperText>A short description of yourself</Field.HelperText> */}
                  <Field.ErrorText>{errors.remarks?.message}</Field.ErrorText>
                </Field.Root>
              </VStack>
            </Dialog.Body>
            {/* Footer Buttons */}
            <Dialog.Footer>
              <Dialog.ActionTrigger asChild>
                <Button variant="outline">Cancel</Button>
              </Dialog.ActionTrigger>
              <Button
                loading={submiting}
                onClick={handleSubmit(onSubmit, () => {
                  toast.error("Please Fill all the fields correctly.");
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
