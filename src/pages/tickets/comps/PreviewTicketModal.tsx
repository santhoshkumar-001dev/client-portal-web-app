import { useEffect, useState } from "react";
import {
  Box,
  Text,
  Portal,
  HStack,
  Badge,
  Drawer,
  Separator,
  Icon,
  Spinner,
} from "@chakra-ui/react";

import type {
  CustomerTicketDetailResponse,
} from "@/types/alltypes.types";
import { CustomerPortalService } from "@/services/allservices.service";
import { showErrorToast } from "@/utils/HelperFunctions";
import { CloseButton } from "@/components/ui/close-button";

import { LuInfo, LuTickets } from "react-icons/lu";
import TicketChat from "./ticketChat/TicketChat";
import type { TicketType } from "../TicketsPage";

const getStatusColor = (status: string) => {
  const normalized = status.toUpperCase();

  if (["COMPLETED", "CLOSED", "RESOLVED"].includes(normalized)) {
    return "green";
  }

  if (["REJECTED", "CANCELLED"].includes(normalized)) {
    return "red";
  }

  if (normalized === "IN_PROGRESS") return "blue";

  return "orange";
};

const PreviewTicketModal = ({
  data,
  onClose,
}: {
  data: TicketType;
  onClose: () => void;
}) => {
  const [ticket, setTicket] =
    useState<CustomerTicketDetailResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const fetchTicket = async () => {
      setLoading(true);

      try {
        const response =
          await CustomerPortalService.getCustomerTicketDetail(data.id);

        if (mounted) setTicket(response);
      } catch (error) {
        showErrorToast(error);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    void fetchTicket();

    return () => {
      mounted = false;
    };
  }, [data.id]);

  return (
    <Drawer.Root
      size="md"
      open
      closeOnEscape={false}
      closeOnInteractOutside={false}
    >
      <Portal>
        <Drawer.Backdrop zIndex={399} />
        <Drawer.Positioner zIndex={400}>
          <Drawer.Content p={0}>
            <Drawer.Header
              p={4}
              borderStyle="solid"
              borderBottomWidth={2}
              borderColor="gray.100"
              _dark={{ borderColor: "gray.800" }}
            >
              <HStack justifyContent="space-between">
                <HStack>
                  <LuTickets size={20} />
                  <Text fontWeight={500} fontSize={18}>
                    Ticket Details
                  </Text>
                </HStack>
                <Drawer.CloseTrigger asChild>
                  <CloseButton size="sm" onClick={onClose} />
                </Drawer.CloseTrigger>
              </HStack>
            </Drawer.Header>

            <Drawer.Body
              padding={3}
              display="flex"
              flexDir="column"
              gap={2}
            >
              {loading ? (
                <Box flex={1} display="flex" justifyContent="center" alignItems="center">
                  <Spinner />
                </Box>
              ) : ticket ? (
                <>
                  <Box
                    p={3}
                    rounded="md"
                    bg="blue.100"
                    _dark={{ bg: "blue.800" }}
                    display="flex"
                    alignItems="center"
                    gap={2}
                  >
                    <Icon
                      as={LuInfo}
                      size="sm"
                      color="blue.800"
                      _dark={{ color: "blue.200" }}
                    />
                    <Text
                      fontWeight={500}
                      color="blue.800"
                      flex={1}
                      _dark={{ color: "blue.100" }}
                      fontSize={14}
                      textWrap="wrap"
                    >
                      {ticket.subject}
                    </Text>
                  </Box>

                  <HStack
                    padding={2}
                    py={4}
                    rounded="lg"
                    borderWidth={2}
                    borderColor="#f4f4f4ff"
                    justifyContent="space-evenly"
                    alignItems="center"
                    _dark={{ borderColor: "gray.800" }}
                  >
                    <Box>
                      <Text fontSize={{ base: 10, md: 12 }} color="gray.400">
                        Unit
                      </Text>
                      <Text fontWeight={500} fontSize={{ base: 12, md: 14 }}>
                        {ticket.unitNumber || "-"}
                      </Text>
                    </Box>

                    <Separator orientation="vertical" height="8" />

                    <Box>
                      <Text fontSize={{ base: 10, md: 12 }} color="gray.400">
                        Ticket ID
                      </Text>
                      <Text fontWeight={500} fontSize={{ base: 12, md: 14 }}>
                        {ticket.ticketNo}
                      </Text>
                    </Box>

                    <Separator orientation="vertical" height="8" />

                    <Box>
                      <Text fontSize={{ base: 10, md: 12 }} color="gray.400">
                        Status
                      </Text>
                      <Badge colorPalette={getStatusColor(ticket.status)}>
                        {ticket.status.replaceAll("_", " ")}
                      </Badge>
                    </Box>

                    <Separator orientation="vertical" height="8" />

                    <Box>
                      <Text fontSize={{ base: 10, md: 12 }} color="gray.400">
                        Raised On
                      </Text>
                      <Text fontWeight={500} fontSize={{ base: 12, md: 14 }}>
                        {new Date(ticket.createdAt).toLocaleDateString()}
                      </Text>
                    </Box>
                  </HStack>

                  <Box flex={1} display="flex" minH={0}>
                    <TicketChat ticketData={ticket} />
                  </Box>
                </>
              ) : (
                <Text color="gray.500" textAlign="center">
                  Unable to load ticket details.
                </Text>
              )}
            </Drawer.Body>
          </Drawer.Content>
        </Drawer.Positioner>
      </Portal>
    </Drawer.Root>
  );
};

export default PreviewTicketModal;