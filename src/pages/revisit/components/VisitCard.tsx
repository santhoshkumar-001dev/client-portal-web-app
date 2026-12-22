import {
  Badge,
  Button,
  Card,
  HStack,
  Separator,
  Text,
  VStack,
} from "@chakra-ui/react";
import StatusBadge from "./StatusBadge";
import { useRevisitContext } from "../RevisitPage";
import ActionDetailsBlock from "./ActionDetailsBlock";
import DateTimeInfoComp from "./DateTimeInfoComp";
import type { RevisitDataType } from "@/types/alltypes.types";

const VisitCard = ({ visit }: { visit: RevisitDataType }) => {
  const { setActiveModalState } = useRevisitContext();

  const borderColorMap: Record<RevisitDataType["status"], string> = {
    requested: "orange",
    rescheduled: "purple",
    scheduled: "blue",
    cancelled: "gray",
    rejected: "red",
    completed: "green",
    pending: "",
  };

  return (
    <Card.Root
      borderLeft={"4px solid "}
      borderLeftColor={borderColorMap[visit.status]}
    >
      <Card.Body gap="2">
        <HStack justifyContent={"space-between"}>
          <DateTimeInfoComp
            date={visit.requestedData.date}
            time={visit.requestedData.time}
          />
          <HStack>
            {visit.createdBySoftware == "CRM" && (
              <Badge variant={"solid"}>By CRM</Badge>
            )}
            <StatusBadge status={visit.status} />
          </HStack>
        </HStack>
        <Card.Title>
          <Text fontSize={18} fontWeight={"semibold"}>
            Visit No : {visit.visitNo}
          </Text>
        </Card.Title>

        <Text color={"fg.muted"} fontSize={"sm"}>
          {visit.requestedData.remarks}
        </Text>

        {/* {visit.status === "rescheduled" && visit.reScheduled && ( */}
        {visit.reScheduled && (
          <VStack alignItems={"start"} gap={2} w={"full"}>
            <Separator orientation={"horizontal"} w={"full"} />
            <Text fontWeight={600} fontSize={"sm"}>
              ReScheduled To
            </Text>
            <DateTimeInfoComp
              date={visit.reScheduled.reScheduledVisitDate}
              time={visit.reScheduled.reScheduledVisitTime}
            />
            <ActionDetailsBlock
              title=" Remarks:"
              message={visit.reScheduled.rescheduledRemarks}
              by={visit.reScheduled.rescheduledBy}
            />
          </VStack>
        )}

        {visit.status == "rejected" && visit.rejectedData && (
          <ActionDetailsBlock
            separator
            title="Rejected Remarks:"
            message={visit.rejectedData.remarks}
            by={visit.rejectedData.rejectedBy}
          />
        )}

        {visit.status == "cancelled" && visit.cancelledData && (
          <ActionDetailsBlock
            separator
            title="Cancelled Remarks:"
            message={visit.cancelledData.remarks}
            by={visit.cancelledData.cancelledBy}
          />
        )}
      </Card.Body>
      {visit.status == "requested" && visit.createdBySoftware == "CUSTOMER" && (
        <Card.Footer justifyContent="flex-end">
          <Button
            onClick={() =>
              setActiveModalState({
                type: "cancel",
                data: visit,
              })
            }
            size={"sm"}
            variant="subtle"
            colorPalette={"red"}
          >
            Cancel
          </Button>
          {/* <Button>Join</Button> */}
        </Card.Footer>
      )}
      {((visit.status == "requested" && visit.createdBySoftware == "CRM") ||
        visit.status == "rescheduled") && (
        <Card.Footer justifyContent="flex-end">
          <Button
            size={"sm"}
            variant={"subtle"}
            colorPalette={"red"}
            onClick={() =>
              setActiveModalState({
                type: "reject",
                data: visit,
              })
            }
          >
            Reject
          </Button>
          <Button
            size={"sm"}
            colorPalette={"green"}
            onClick={() =>
              setActiveModalState({
                type: "accept",
                data: visit,
              })
            }
          >
            Accept
          </Button>
          {/* <Button>Join</Button> */}
        </Card.Footer>
      )}
      {}
    </Card.Root>
  );
};

export default VisitCard;
