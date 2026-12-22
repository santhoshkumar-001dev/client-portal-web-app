
import {
  Badge,
  Box,
  Button,
  Flex,
  Heading,
  HStack,
  Icon,
  Separator,
  Spinner,
  Text,
  VStack,
} from "@chakra-ui/react";
import {
  FiCalendar,
  FiFileText,
  FiRefreshCw,
  FiX,
} from "react-icons/fi";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";

import { useColorModeValue } from "@/components/ui/color-mode";
import { useBookingData } from "@/hooks/BookingDataProvider";
import { CustomerPortalService } from "@/services/allservices.service";
import type {
  CustomerServiceRequest,
  CustomerRequestStatus,
} from "@/types/alltypes.types";

interface MyRequestsProps {
  modelCloseHandler: () => void;
}

const getStatusLabel = (status: CustomerRequestStatus) => {
  switch (status) {
    case "PENDING":
      return "Pending";
    case "IN_PROGRESS":
      return "Under Review";
    case "ACCEPTED":
      return "Accepted";
    case "REJECTED":
      return "Rejected";
    case "CLOSED":
      return "Closed";
    default:
      return status;
  }
};

const getStatusColor = (status: CustomerRequestStatus) => {
  switch (status) {
    case "ACCEPTED":
      return "green";
    case "REJECTED":
      return "red";
    case "IN_PROGRESS":
      return "blue";
    case "PENDING":
      return "orange";
    case "CLOSED":
      return "gray";
    default:
      return "gray";
  }
};

const getRequestTitle = (request: CustomerServiceRequest) => {
  return (
    request.typeLabel ||
    (request.type === "FLAT_SWAP"
      ? "Flat Swap Request"
      : request.type === "FLAT_CANCEL"
        ? "Flat Cancellation Request"
        : "Flat Revisit Request")
  );
};

const formatDate = (date: string | null) => {
  if (!date) return "-";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "-";

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const MyRequests = ({ modelCloseHandler }: MyRequestsProps) => {
  const { selectedBookingId } = useBookingData();

  const [requests, setRequests] = useState<CustomerServiceRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [withdrawingId, setWithdrawingId] = useState<string | null>(null);

  // Theme-aware colors
  const cardBg = useColorModeValue("white", "gray.800");
  const pageText = useColorModeValue("gray.800", "gray.100");
  const secondaryText = useColorModeValue("gray.500", "gray.400");
  const borderColor = useColorModeValue("gray.200", "gray.700");
  const subtleBg = useColorModeValue("gray.50", "gray.700");
  const iconBg = useColorModeValue("gray.100", "gray.700");
  const iconColor = useColorModeValue("gray.600", "gray.300");
  const dividerColor = useColorModeValue("gray.100", "gray.700");

  const fetchRequests = useCallback(async () => {
    if (!selectedBookingId) {
      setRequests([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(false);

      const response =
        await CustomerPortalService.getCustomerRequests(selectedBookingId);

      setRequests(response);
    } catch (err) {
      console.error("Failed to fetch customer requests:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [selectedBookingId]);

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  const handleWithdraw = async (requestId: string) => {
    try {
      setWithdrawingId(requestId);

      await CustomerPortalService.withdrawCustomerRequest(requestId);

      toast.success("Request withdrawn successfully.");

      await fetchRequests();
    } catch (error) {
      console.error("Failed to withdraw request:", error);
      toast.error("Unable to withdraw request. Please try again.");
    } finally {
      setWithdrawingId(null);
    }
  };

  const pendingCount = requests.filter(
    (request) => request.status === "PENDING",
  ).length;

  const approvedCount = requests.filter(
    (request) => request.status === "ACCEPTED",
  ).length;

  const rejectedCount = requests.filter(
    (request) => request.status === "REJECTED",
  ).length;

  const summaryItems = [
    {
      label: "Pending",
      count: pendingCount,
      color: "orange",
      icon: FiRefreshCw,
    },
    {
      label: "Accepted",
      count: approvedCount,
      color: "green",
      icon: FiFileText,
    },
    {
      label: "Rejected",
      count: rejectedCount,
      color: "red",
      icon: FiX,
    },
  ];

  return (
    <VStack>
      {/* Content */}
      <Box
        p={{ base: 4, sm: 5, md: 6, lg: 8 }}
        maxH={{ base: "65vh", md: "70vh" }}
        overflowY="auto"
      >
        {loading ? (
          <Flex justify="center" align="center" py={12} gap={3}>
            <Spinner size="md" color="teal.500" />
            <Text fontSize="sm" color={secondaryText}>
              Loading your requests...
            </Text>
          </Flex>
        ) : error ? (
          <VStack py={10} gap={3}>
            <Text color="red.500" fontSize="sm">
              Unable to load your requests.
            </Text>

            <Button size="sm" variant="outline" onClick={fetchRequests}>
              Retry
            </Button>
          </VStack>
        ) : (
          <>
            {/* Summary */}
            <Box
              display="grid"
              gridTemplateColumns={{
                base: "1fr",
                sm: "repeat(3, minmax(0, 1fr))",
              }}
              gap={{ base: 3, md: 4 }}
              mb={{ base: 6, md: 8 }}
            >
              {summaryItems.map((item) => (
                <Box
                  key={item.label}
                  p={{ base: 4, md: 5 }}
                  borderWidth="1px"
                  borderColor={borderColor}
                  borderRadius="lg"
                  bg={cardBg}
                >
                  <HStack justify="space-between" mb={3}>
                    <Text
                      fontSize={{ base: "sm", md: "md" }}
                      color={secondaryText}
                      fontWeight="medium"
                    >
                      {item.label}
                    </Text>

                    <Icon
                      as={item.icon}
                      color={`${item.color}.500`}
                      boxSize={5}
                    />
                  </HStack>

                  <Heading size="xl" color={pageText}>
                    {item.count}
                  </Heading>
                </Box>
              ))}
            </Box>

            {/* Request History */}
            <Flex
              align={{ base: "flex-start", sm: "center" }}
              justify="space-between"
              gap={3}
              mb={4}
              wrap="wrap"
            >
              <Heading size="md" color={pageText}>
                Request History
              </Heading>

              <Badge colorPalette="teal" variant="subtle" px={3} py={1}>
                {requests.length} Requests
              </Badge>
            </Flex>

            {!requests.length ? (
              <VStack py={12} gap={3}>
                <Icon as={FiFileText} boxSize={9} color={secondaryText} />

                <Text fontSize="sm" fontWeight="medium" color={pageText}>
                  No requests found
                </Text>

                <Text fontSize="xs" color={secondaryText} textAlign="center">
                  Your booking requests will appear here.
                </Text>
              </VStack>
            ) : (
              <VStack align="stretch" gap={0}>
                {requests.map((request, index) => (
                  <Box key={request.id}>
                    <Flex
                      py={{ base: 4, md: 5 }}
                      gap={4}
                      align="flex-start"
                      justify="space-between"
                      direction={{ base: "column", sm: "row" }}
                    >
                      {/* Request details */}
                      <HStack align="flex-start" gap={3} flex="1" minW={0}>
                        <Flex
                          boxSize={{ base: "40px", md: "46px" }}
                          flexShrink={0}
                          align="center"
                          justify="center"
                          borderRadius="lg"
                          bg={iconBg}
                          color={iconColor}
                        >
                          <Icon as={FiFileText} boxSize={5} />
                        </Flex>

                        <Box flex="1" minW={0}>
                          <Text
                            fontSize={{ base: "sm", md: "md" }}
                            fontWeight="semibold"
                            color={pageText}
                          >
                            {getRequestTitle(request)}
                          </Text>

                          <Text
                            fontSize="sm"
                            color={secondaryText}
                            mt={2}
                            lineHeight="tall"
                            whiteSpace="pre-wrap"
                            overflowWrap="anywhere"
                          >
                            {request.reason}
                          </Text>

                          <HStack
                            gap={2}
                            mt={3}
                            color={secondaryText}
                            flexWrap="wrap"
                          >
                            <Icon as={FiCalendar} boxSize={3} />

                            <Text fontSize="xs">
                              {formatDate(request.createdAt)}
                            </Text>

                            <Text fontSize="xs">•</Text>

                            <Text
                              fontSize="xs"
                              overflowWrap="anywhere"
                              wordBreak="break-all"
                            >
                              {request.id}
                            </Text>
                          </HStack>

                          {request.staffRemarks && (
                            <Box
                              mt={4}
                              p={3}
                              bg={subtleBg}
                              borderRadius="md"
                              borderWidth="1px"
                              borderColor={borderColor}
                            >
                              <Text
                                fontSize="xs"
                                fontWeight="semibold"
                                color={pageText}
                                mb={1}
                              >
                                Staff Remarks
                              </Text>

                              <Text fontSize="sm" color={secondaryText}>
                                {request.staffRemarks}
                              </Text>

                              {request.handledByName && (
                                <Text
                                  fontSize="xs"
                                  color={secondaryText}
                                  mt={2}
                                >
                                  Handled by: {request.handledByName}
                                </Text>
                              )}
                            </Box>
                          )}
                        </Box>
                      </HStack>

                      {/* Status and action */}
                      <VStack
                        align={{ base: "start", sm: "end" }}
                        gap={2}
                        flexShrink={0}
                        w={{ base: "100%", sm: "auto" }}
                        pl={{ base: "52px", sm: 0 }}
                      >
                        <Badge
                          colorPalette={getStatusColor(request.status)}
                          variant="subtle"
                          borderRadius="full"
                          px={3}
                          py={1}
                        >
                          {getStatusLabel(request.status)}
                        </Badge>

                        {request.status === "PENDING" && (
                          <Button
                            size="sm"
                            variant="outline"
                            colorPalette="red"
                            loading={withdrawingId === request.id}
                            disabled={withdrawingId !== null}
                            onClick={() => handleWithdraw(request.id)}
                          >
                            Withdraw
                          </Button>
                        )}
                      </VStack>
                    </Flex>

                    {index !== requests.length - 1 && (
                      <Separator borderColor={dividerColor} />
                    )}
                  </Box>
                ))}
              </VStack>
            )}
          </>
        )}
      </Box>

      {/* Footer */}
      <Flex
        px={{ base: 4, md: 6, lg: 8 }}
        py={4}
        justify="flex-end"
      >
        <Button
          variant="outline"
          colorPalette="gray"
          onClick={modelCloseHandler}
        >
          Close
        </Button>
      </Flex>
    </VStack>
  );
};

export default MyRequests;
