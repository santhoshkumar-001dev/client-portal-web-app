import { useEffect, useState } from "react";
import {
  Badge,
  Box,
  EmptyState,
  Flex,
  HStack,
  Image,
  Progress,
  Stat,
  Table,
  Text,
  VStack,
} from "@chakra-ui/react";
import { TbReceiptOff } from "react-icons/tb";

import unitSvg from "../../assets/svg/unit.svg";

import { PageLoader } from "@/components/PageLoader";
import ErrorPage from "@/lib/errorBoundary/ErrorPage";
import { useBookingData } from "@/hooks/BookingDataProvider";
import { useAuthStore } from "@/store/useAuthStrore";
import { CustomerPortalService } from "@/services/allservices.service";
import { formatIndianAmt, showErrorToast } from "@/utils/HelperFunctions";

import type {
  CustomerPaymentScheduleResponse,
  CustomerPaymentScheduleStage,
} from "@/types/alltypes.types";

/* =========================================
   HELPERS
========================================= */

const formatAmount = (
  amount: number | null | undefined,
): string => {
  if (amount === null || amount === undefined) {
    return "N/A";
  }

  return `₹ ${formatIndianAmt(amount)}`;
};

const formatDate = (
  value: string | null | undefined,
): string => {
  if (!value) return "N/A";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getProgressColor = (percentage: number) => {
  if (percentage < 20) return "red";
  if (percentage < 50) return "orange";
  if (percentage < 80) return "blue";
  return "green";
};

/* =========================================
   MAIN COMPONENT
========================================= */

const PaymentSchedule = () => {
  const { bookings, selectedBookingId } = useBookingData();

  const customer = useAuthStore((state) => state.customer);

  const [scheduleData, setScheduleData] =
    useState<CustomerPaymentScheduleResponse | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const selectedBooking =
    bookings.find(
      (booking) => booking.bookingId === selectedBookingId,
    ) ?? bookings[0];

  /* =========================================
     FETCH PAYMENT SCHEDULE
  ========================================= */

  useEffect(() => {
    let isMounted = true;

    const getPaymentSchedule = async () => {
      if (!selectedBooking?.bookingId) {
        setScheduleData(null);
        setLoading(false);
        setError(false);
        return;
      }

      setLoading(true);
      setError(false);
      setScheduleData(null);

      try {
        const response =
          await CustomerPortalService.getPaymentSchedule(
            selectedBooking.bookingId,
          );

        if (!isMounted) return;

        setScheduleData(response);
      } catch (err) {
        if (!isMounted) return;

        setScheduleData(null);
        setError(true);
        showErrorToast(err);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    getPaymentSchedule();

    return () => {
      isMounted = false;
    };
  }, [selectedBooking?.bookingId]);

  /* =========================================
     LOADING
  ========================================= */

  if (loading) {
    return (
      <Box w="full" h="full" minH="60vh">
        <PageLoader />
      </Box>
    );
  }

  /* =========================================
     ERROR
  ========================================= */

  if (error) {
    return (
      <ErrorPage
        ErrorIcon={<TbReceiptOff />}
        title="Error While Fetching Payments Data"
      />
    );
  }

  /* =========================================
     EMPTY STATE
  ========================================= */

  if (!scheduleData) {
    return (
      <EmptyState.Root size="lg" h="full" minH="60vh">
        <EmptyState.Content>
          <EmptyState.Indicator>
            <TbReceiptOff />
          </EmptyState.Indicator>

          <VStack textAlign="center">
            <EmptyState.Title color="red">
              Payment Schedule Not Available
            </EmptyState.Title>

            <EmptyState.Description>
              Payment schedule details could not be found.
            </EmptyState.Description>
          </VStack>
        </EmptyState.Content>
      </EmptyState.Root>
    );
  }

  const {
    projectName,
    unitNumber,
    paymentScheme,
    paidPercent,
    summary,
    stages,
    total,
    demandedPercent,
    lastDemandedDate,
  } = scheduleData;

  const percentage = Math.min(
    100,
    Math.max(0, paidPercent ?? 0),
  );

  return (
    <VStack
      align="start"
      w="full"
      h="full"
      pt={{ base: 2, sm: 8 }}
      overflow="auto"
      gap={4}
    >
      {/* =====================================
          DETAILS
      ===================================== */}

      <Box w="full" p={{ base: 2, sm: 4 }}>
        <Text
          color="green.600"
          fontWeight="600"
          fontSize={{ base: "sm", sm: "md" }}
          pb={4}
        >
          Details
        </Text>

        <Flex
          flexDirection={{
            base: "column",
            md: "row",
          }}
          gap={4}
          w="full"
          justify="space-between"
          align={{ base: "stretch", md: "start" }}
        >
          {/* CUSTOMER AND PAYMENT PROGRESS */}

          <HStack
            gap={4}
            pb={{ base: 2, sm: 0 }}
            align="center"
            flex="1"
          >
            <Image
              src={unitSvg}
              alt="Unit"
              w={{ base: 10, sm: 20 }}
            />

            <Stat.Root w="full" maxW="300px">
              <Stat.HelpText fontWeight="500">
                <Text
                  fontWeight="600"
                  color="fg"
                  fontSize={{ base: "sm", sm: "md" }}
                >
                  {projectName} - {unitNumber}
                </Text>
              </Stat.HelpText>

              <Stat.Label
                fontWeight="500"
                color="fg"
              >
                {customer?.name ?? "Customer"}
              </Stat.Label>

              <Stat.ValueText
                fontSize={{ base: "sm", sm: "lg" }}
                fontWeight="600"
              >
                {percentage}%
              </Stat.ValueText>

              <Progress.Root
                colorPalette={getProgressColor(percentage)}
                min={0}
                max={100}
                value={percentage}
                size="md"
              >
                <Progress.Track
                  borderRadius="lg"
                  border="1px solid"
                  borderColor="gray.400"
                >
                  <Progress.Range />
                </Progress.Track>
              </Progress.Root>

              <Text
                fontSize="xs"
                color="fg.muted"
                mt={1}
              >
                Total amount paid: {formatAmount(summary.totalPaid)}
              </Text>
            </Stat.Root>
          </HStack>

          {/* PAYMENT SUMMARY */}

          <Box
            w={{ base: "full", md: "auto" }}
            minW={{ md: "300px" }}
            maxW={{ md: "480px" }}
            overflowX="auto"
          >
            <Table.Root
              size="sm"
              variant="outline"
              showColumnBorder
              borderRadius="sm"
              fontSize={{ base: "xs", sm: "sm" }}
              w="full"
            >
              <Table.Body>
                <SummaryRow
                  label="UDS"
                  value={
                    summary.uds !== null
                      ? String(summary.uds)
                      : "N/A"
                  }
                />

                <SummaryRow
                  label="Payment Scheme"
                  value={
                    paymentScheme ??
                    summary.scheme ??
                    "N/A"
                  }
                />

                <SummaryRow
                  label="Total Flat Value"
                  value={formatAmount(summary.totalFlatValue)}
                />

                <SummaryRow
                  label="GST"
                  value={formatAmount(summary.gst)}
                />

                <SummaryRow
                  label="Total Flat Cost"
                  value={formatAmount(summary.totalFlatCost)}
                  bold
                />

                <SummaryRow
                  label="Total Amount Paid"
                  value={formatAmount(summary.totalPaid)}
                />

                <SummaryRow
                  label="Balance Amount"
                  value={formatAmount(summary.balance)}
                  bold
                />
              </Table.Body>
            </Table.Root>
          </Box>
        </Flex>
      </Box>

      {/* =====================================
          PAYMENT SCHEDULE TABLE
      ===================================== */}

      <Box
        w="full"
        p={{ base: 2, sm: 4 }}
        mb={4}
      >
        <Text
          color="green.600"
          fontWeight="600"
          fontSize={{ base: "sm", sm: "md" }}
          mb={4}
        >
          Payment Schedule
        </Text>

        <Box w="full" overflowX="auto">
          <Table.Root
            size="sm"
            variant="outline"
            showColumnBorder
            borderRadius="sm"
            fontSize={{ base: "xs", sm: "sm" }}
            minW="650px"
          >
            <Table.Header
              bg="bg.subtle"
            >
              <Table.Row>
                <Table.ColumnHeader textAlign="center">
                  Stage
                </Table.ColumnHeader>

                <Table.ColumnHeader textAlign="center">
                  Percentage
                </Table.ColumnHeader>

                <Table.ColumnHeader textAlign="end">
                  Amount
                </Table.ColumnHeader>

                <Table.ColumnHeader textAlign="end">
                  Paid Amount
                </Table.ColumnHeader>

                <Table.ColumnHeader textAlign="end">
                  Balance
                </Table.ColumnHeader>

                <Table.ColumnHeader textAlign="center">
                  Status
                </Table.ColumnHeader>
              </Table.Row>
            </Table.Header>

            <Table.Body>
              {stages?.length ? (
                stages.map((stage) => (
                  <PaymentStageRow
                    key={stage.id}
                    stage={stage}
                  />
                ))
              ) : (
                <Table.Row>
                  <Table.Cell
                    colSpan={6}
                    textAlign="center"
                    py={6}
                  >
                    No payment stages available.
                  </Table.Cell>
                </Table.Row>
              )}

              {/* TOTAL ROW */}

              <Table.Row bg="bg.subtle">
                <Table.Cell fontWeight="600">
                  Total
                </Table.Cell>

                <Table.Cell
                  textAlign="center"
                  fontWeight="600"
                >
                  {total.percent}%
                </Table.Cell>

                <Table.Cell
                  textAlign="end"
                  fontWeight="600"
                  whiteSpace="nowrap"
                >
                  {formatAmount(total.amount)}
                </Table.Cell>

                <Table.Cell
                  textAlign="end"
                  fontWeight="600"
                  whiteSpace="nowrap"
                >
                  {formatAmount(summary.totalPaid)}
                </Table.Cell>

                <Table.Cell
                  textAlign="end"
                  fontWeight="600"
                  whiteSpace="nowrap"
                >
                  {formatAmount(summary.balance)}
                </Table.Cell>

                <Table.Cell textAlign="center">
                  <Badge
                    colorPalette={
                      summary.balance <= 0
                        ? "green"
                        : "orange"
                    }
                  >
                    {summary.balance <= 0
                      ? "Completed"
                      : "Pending"}
                  </Badge>
                </Table.Cell>
              </Table.Row>
            </Table.Body>
          </Table.Root>
        </Box>
      </Box>

      {/* =====================================
          DEMAND DETAILS
      ===================================== */}

      <HStack
        p={4}
        justify="end"
        flexWrap="wrap"
        gap={2}
        fontSize={{ base: "xs", sm: "sm" }}
        w="full"
        fontWeight="600"
      >
        <Text color="fg.error">
          Demanded Percentage:
        </Text>

        <Text>
          {demandedPercent ?? 0}%
        </Text>

        <Text color="fg.error" ml={{ base: 0, sm: 4 }}>
          Last Demanded Date:
        </Text>

        <Text>
          {formatDate(lastDemandedDate)}
        </Text>
      </HStack>
    </VStack>
  );
};

/* =========================================
   SUMMARY ROW
========================================= */

const SummaryRow = ({
  label,
  value,
  bold = false,
}: {
  label: string;
  value: string;
  bold?: boolean;
}) => (
  <Table.Row>
    <Table.Cell
      px={4}
      py={2}
      fontWeight={bold ? "600" : "400"}
    >
      {label}
    </Table.Cell>

    <Table.Cell
      px={4}
      py={2}
      textAlign="end"
      fontWeight={bold ? "600" : "400"}
      whiteSpace="nowrap"
    >
      {value}
    </Table.Cell>
  </Table.Row>
);

/* =========================================
   PAYMENT STAGE ROW
========================================= */

const PaymentStageRow = ({
  stage,
}: {
  stage: CustomerPaymentScheduleStage;
}) => (
  <Table.Row>
    <Table.Cell
      px={4}
      py={2}
      fontWeight="500"
      whiteSpace="normal"
    >
      {stage.stage}
    </Table.Cell>

    <Table.Cell
      textAlign="center"
      whiteSpace="nowrap"
    >
      {stage.percent}%
    </Table.Cell>

    <Table.Cell
      textAlign="end"
      whiteSpace="nowrap"
    >
      {formatAmount(stage.amount)}
    </Table.Cell>

    <Table.Cell
      textAlign="end"
      whiteSpace="nowrap"
    >
      {formatAmount(stage.paidAmount)}
    </Table.Cell>

    <Table.Cell
      textAlign="end"
      whiteSpace="nowrap"
    >
      {formatAmount(stage.balanceAmount)}
    </Table.Cell>

    <Table.Cell textAlign="center">
      <Badge
        colorPalette={
          stage.status === "Completed"
            ? "green"
            : "orange"
        }
      >
        {stage.status}
      </Badge>
    </Table.Cell>
  </Table.Row>
);

export default PaymentSchedule;