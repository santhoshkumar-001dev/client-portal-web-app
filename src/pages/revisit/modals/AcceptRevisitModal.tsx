import { useAuth } from "@/hooks/AuthProvider";
import type { BACKEND_VISIT_KEYS, RevisitDataType } from "@/types/revisit";
import {
  Alert,
  Button,
  CloseButton,
  Dialog,
  Portal,
  Text,
  VStack,
} from "@chakra-ui/react";
import { FaRegCalendarCheck } from "react-icons/fa";
import DateTimeInfoComp from "../components/DateTimeInfoComp";
import { useState } from "react";
import { customerPortalAxiosInstance } from "@/lib/axios/crmAxiosInstance";
import { RevisitformatterFunc, showErrorToast } from "@/utils/HelperFunctions";
import type { ErrorToastType } from "@/utils/crmTypes";
import toast from "react-hot-toast";
import { useRevisitContext } from "../RevisitPage";
// interface AcceptReVisitObjectType {
//   id: string;
//   visitNo: number | string;
//   acceptedBy: string;
// }
const AcceptRevisitModal = ({
  data,
  closeModal,
}: {
  data: RevisitDataType;
  closeModal: () => void;
}) => {
  const { token } = useAuth();
  const { setRevisitData } = useRevisitContext();
  const [submitting, setSubmitting] = useState<boolean>(false);

  const onsubmit = async () => {
    setSubmitting(true);

    try {
      const response = await customerPortalAxiosInstance.patch<{
        message: string;
        success: boolean;
        visitData: BACKEND_VISIT_KEYS;
      }>(`visit/accept/${data.token}?auth=${token}`);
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
      placement={"top"}
      motionPreset="slide-in-bottom"
    >
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title fontSize={18} fontWeight={"semibold"}>
                Visit No : {data.visitNo}
              </Dialog.Title>
            </Dialog.Header>
            <Dialog.Body spaceY={6}>
              <VStack
                // p={6}
                // border={" 2px dashed "}
                borderColor={"green"}
                rounded={"lg"}
                m={2}
                alignItems={"start"}
              >
                <Text fontSize={"md"} fontWeight={600}>
                  Your Visit will be Scheduling on:
                </Text>
                {data.reScheduled ? (
                  <DateTimeInfoComp
                    date={data.reScheduled.reScheduledVisitDate}
                    time={data.reScheduled.reScheduledVisitTime}
                  />
                ) : (
                  <DateTimeInfoComp
                    date={data.requestedData.date}
                    time={data.requestedData.time}
                  />
                )}
              </VStack>
              <Alert.Root
                borderStartWidth="3px"
                borderStartColor="colorPalette.600"
                status="info"
                colorPalette="green"
              >
                <Alert.Indicator />
                <Alert.Content>
                  <Alert.Title>
                    Please confirm if you want to accept this visit request.
                  </Alert.Title>
                  <Alert.Description>
                    By accepting, you acknowledge that the visit will be
                    scheduled as per the provided date and time, and any
                    necessary arrangements will be made accordingly.
                  </Alert.Description>
                </Alert.Content>
              </Alert.Root>
            </Dialog.Body>
            <Dialog.Footer>
              {/* <Dialog.ActionTrigger asChild>
                <Button variant="outline">Cancel</Button>
              </Dialog.ActionTrigger> */}
              <Button
                variant={"solid"}
                colorPalette={"green"}
                loading={submitting}
                onClick={onsubmit}
              >
                <FaRegCalendarCheck /> Accept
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

export default AcceptRevisitModal;
