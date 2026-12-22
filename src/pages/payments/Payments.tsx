import { memo, useEffect, useState } from "react";
import {
  Badge,
  Box,
  Button as ChakraButton,
  chakra,
  HStack,
  Image,
  SimpleGrid,
  Table,
  Text,
  VStack,
} from "@chakra-ui/react";
import { FaFilePdf } from "react-icons/fa";

import {
  DialogBody,
  DialogCloseTrigger,
  DialogContent,
  DialogHeader,
  DialogRoot,
  DialogTitle,
} from "@/components/ui/dialog";

import { useBookingData } from "@/hooks/BookingDataProvider";
import { CustomerPortalService } from "@/services/allservices.service";
import type {
  CustomerPaymentTransaction,
  CustomerPaymentsResponse,
} from "@/types/alltypes.types";

import { PageLoader } from "@/components/PageLoader";
import { formatIndianAmt, showErrorToast } from "@/utils/HelperFunctions";

import coinSvg from "../../assets/svg/coin.svg";

// ============================================
// Types
// ============================================

type PaymentPreviewFile = {
  fileName: string;
  fileType: string;
  url: string;
};

// ============================================
// Helpers
// ============================================

const formatDate = (value?: string | null) => {
  if (!value) return "-";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "-";

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatAmount = (value?: number | null) => {
  return formatIndianAmt(value ?? 0);
};

const isImageFile = (file: PaymentPreviewFile) =>
  file.fileType?.startsWith("image/");

const isPdfFile = (file: PaymentPreviewFile) =>
  file.fileType === "application/pdf";

// ============================================
// Payments
// ============================================

const Payments = memo(() => {
  const { bookings, selectedBookingId, selectedBooking } = useBookingData();
  const [loading, setLoading] = useState(false);
  const [payments, setPayments] = useState<CustomerPaymentsResponse | null>(
    null,
  );
  const [error, setError] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const getPayments = async () => {
      if (!selectedBookingId) {
        setPayments(null);
        return;
      }

      try {
        setLoading(true);
        setError(false);
        setPayments(null);

        const response =
          await CustomerPortalService.getPayments(selectedBookingId);

        if (isMounted) {
          setPayments(response);
        }
      } catch (err) {
        if (isMounted) {
          setError(true);
          showErrorToast(err);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    getPayments();

    return () => {
      isMounted = false;
    };
  }, [selectedBookingId]);

  if (!bookings?.length || !selectedBooking) {
    return (
      <Box w="full" h="full" p="4">
        <NotPayment />
      </Box>
    );
  }

  if (loading) {
    return (
      <Box w="full" h="full">
        <PageLoader />
      </Box>
    );
  }

  if (error) {
    return (
      <VStack w="full" h="full" justify="center" p="4">
        <Text color="red.500" fontWeight="600">
          Unable to load payment details.
        </Text>
        <Text color="gray.500" fontSize="sm">
          Please try again later.
        </Text>
      </VStack>
    );
  }

  if (!payments || !payments.transactions?.length) {
    return (
      <Box w="full" h="full" p={{ base: "2", sm: "4" }} overflow="auto">
        <NotPayment bookedDate={selectedBooking.bookedDate} />
      </Box>
    );
  }

  return (
    <Box w="full" h="full" p={{ base: "2", sm: "4" }} overflow="auto">
      <Transactions
        payments={payments}
        unitNumber={selectedBooking.unit?.unitNumber}
      />
    </Box>
  );
});

Payments.displayName = "Payments";

export default Payments;

// ============================================
// No Payment State
// ============================================

const NotPayment = ({ bookedDate }: { bookedDate?: string | null }) => {
  const bookingDate = bookedDate ? new Date(bookedDate) : null;

  const validBookingDate = bookingDate && !Number.isNaN(bookingDate.getTime());

  const diffInDays = validBookingDate
    ? Math.max(
        0,
        Math.floor(
          (Date.now() - bookingDate.getTime()) / (1000 * 60 * 60 * 24),
        ),
      )
    : 0;

  return (
    <VStack
      w="full"
      h="full"
      minH="300px"
      justify="center"
      align="center"
      gap="3"
      textAlign="center"
    >
      <Image src={coinSvg} alt="Payment Coin" w="52" />

      {validBookingDate ? (
        <>
          <Text color="red.500" fontWeight="600">
            The payment process is yet to begin.
          </Text>

          <Text fontSize="sm" color="gray.600" _dark={{ color: "gray.400" }}>
            This booking dated {formatDate(bookedDate)} has experienced a delay
            of {diffInDays} days.
          </Text>
        </>
      ) : (
        <Text color="red.500" fontWeight="600">
          Unit is Not Booked
        </Text>
      )}
    </VStack>
  );
};

// ============================================
// Transactions
// ============================================

const Transactions = ({
  payments,
  unitNumber,
}: {
  payments: CustomerPaymentsResponse;
  unitNumber?: string;
}) => {
  const { totals, transactions } = payments;

  return (
    <VStack
      w="full"
      align="stretch"
      gap="4"
      className="paymentTransections"
      pb="6"
    >
      <VStack align="stretch" gap="3">
        <HStack w="full" justify="space-between" wrap="wrap">
          <HStack gap="2">
            <Text
              color="green.600"
              fontSize={{ base: "sm", sm: "md" }}
              fontWeight="600"
            >
              Payment Overview
            </Text>

            {unitNumber && (
              <Badge colorPalette="green">Unit No. {unitNumber}</Badge>
            )}
          </HStack>
        </HStack>

        <PaymentTotals totals={totals} />
      </VStack>

      <Box borderTopWidth="1px" pt="4">
        <Text
          color="green.600"
          fontSize={{ base: "sm", sm: "md" }}
          fontWeight="600"
          mb="3"
        >
          Transactions
        </Text>

        <TransactionTable transactions={transactions} />
      </Box>
    </VStack>
  );
};

// ============================================
// Payment Totals
// ============================================

const PaymentTotals = ({
  totals,
}: {
  totals: CustomerPaymentsResponse["totals"];
}) => {
  const summaryItems = [
    {
      label: "Total Flat Cost",
      value: formatAmount(totals.totalFlatCost),
      color: "blue.600",
    },
    {
      label: "Total Paid",
      value: formatAmount(totals.totalPaid),
      color: "green.600",
    },
    {
      label: "Balance Payable",
      value: formatAmount(totals.balancePayable),
      color: "orange.600",
    },
    {
      label: "Under Verification",
      value: formatAmount(totals.underVerification),
      color: "purple.600",
    },
  ];

  return (
    <VStack w="full" align="stretch" gap="3">
      <SimpleGrid columns={{ base: 1, sm: 2, lg: 4 }} gap="3">
        {summaryItems.map((item) => (
          <Box
            key={item.label}
            p="3"
            borderWidth="1px"
            borderRadius="lg"
            bg="white"
            _dark={{ bg: "gray.900" }}
          >
            <Text fontSize="xs" color="gray.500" mb="2">
              {item.label}
            </Text>

            <Text
              fontSize={{ base: "md", md: "lg" }}
              fontWeight="700"
              color={item.color}
              whiteSpace="nowrap"
            >
              {item.value}
            </Text>
          </Box>
        ))}
      </SimpleGrid>

      <Box
        p="3"
        borderWidth="1px"
        borderRadius="lg"
        bg="white"
        _dark={{ bg: "gray.900" }}
      >
        <HStack justify="space-between" mb="2">
          <Text fontSize="sm" fontWeight="600">
            Payment Progress
          </Text>

          <Text fontSize="sm" fontWeight="700" color="green.600">
            {totals.paidPercent == null ? "-" : `${totals.paidPercent}%`}
          </Text>
        </HStack>

        <Box
          w="full"
          h="9px"
          bg="gray.100"
          _dark={{ bg: "gray.700" }}
          borderRadius="full"
          overflow="hidden"
        >
          <Box
            h="full"
            bg="green.500"
            borderRadius="full"
            w={`${Math.min(Math.max(totals.paidPercent ?? 0, 0), 100)}%`}
          />
        </Box>

        <HStack justify="space-between" mt="2">
          <Text fontSize="xs" color="gray.500">
            Paid: {formatAmount(totals.totalPaid)}
          </Text>

          <Text fontSize="xs" color="gray.500">
            Balance: {formatAmount(totals.balancePayable)}
          </Text>
        </HStack>
      </Box>
    </VStack>
  );
};

// ============================================
// Transaction Table
// ============================================

const TransactionTable = ({
  transactions,
}: {
  transactions: CustomerPaymentTransaction[];
}) => {
  return (
    <Box w="full" overflowX="auto">
      <Table.Root size="sm" variant="outline" interactive minW="1000px">
        <Table.Header>
          <Table.Row>
            <Table.ColumnHeader>S.No</Table.ColumnHeader>
            <Table.ColumnHeader>Payment Date</Table.ColumnHeader>
            <Table.ColumnHeader>Payment Type</Table.ColumnHeader>
            <Table.ColumnHeader>Paid Amount</Table.ColumnHeader>
            <Table.ColumnHeader>Balance Payable</Table.ColumnHeader>
            <Table.ColumnHeader>Bank Name</Table.ColumnHeader>
            <Table.ColumnHeader>Transaction No.</Table.ColumnHeader>
            <Table.ColumnHeader>Cheque Given Name</Table.ColumnHeader>
            <Table.ColumnHeader>Files</Table.ColumnHeader>
            <Table.ColumnHeader>Receipt</Table.ColumnHeader>
            <Table.ColumnHeader>Status</Table.ColumnHeader>
          </Table.Row>
        </Table.Header>

        <Table.Body>
          {transactions.map((transaction, index) => (
            <TransactionRow
              key={transaction.id}
              transaction={transaction}
              index={index}
            />
          ))}
        </Table.Body>
      </Table.Root>
    </Box>
  );
};

// ============================================
// Transaction Row
// ============================================

const TransactionRow = ({
  transaction,
  index,
}: {
  transaction: CustomerPaymentTransaction;
  index: number;
}) => {
  const isUnderVerification = transaction.status === "UNDER_VERIFICATION";

  const paymentFiles = (transaction.files ?? []) as PaymentPreviewFile[];

  const receiptFiles = (transaction.receipt?.files ??
    []) as PaymentPreviewFile[];

  return (
    <Table.Row>
      <Table.Cell>{index + 1}</Table.Cell>

      <Table.Cell whiteSpace="nowrap">
        {formatDate(transaction.date)}
      </Table.Cell>

      <Table.Cell>
        {transaction.typeLabel || transaction.type || "-"}
      </Table.Cell>

      <Table.Cell whiteSpace="nowrap" fontWeight="500">
        {formatAmount(transaction.paidAmount)}
      </Table.Cell>

      <Table.Cell whiteSpace="nowrap">
        {formatAmount(transaction.balancePayable)}
      </Table.Cell>

      <Table.Cell>{transaction.bankName || "-"}</Table.Cell>

      <Table.Cell>{transaction.cardOrChequeNo || "-"}</Table.Cell>

      <Table.Cell>{transaction.chequeGivenName || "-"}</Table.Cell>

      <Table.Cell>
        {paymentFiles.length > 0 ? (
          <FilePreviewButton
            files={paymentFiles}
            label="Files"
            colorPalette="blue"
          />
        ) : (
          "-"
        )}
      </Table.Cell>

      <Table.Cell>
        {receiptFiles.length > 0 ? (
          <VStack align="start" gap="1">
            {transaction.receipt?.receiptNo && (
              <Text fontSize="xs" color="gray.500">
                {transaction.receipt.receiptNo}
              </Text>
            )}

            <FilePreviewButton
              files={receiptFiles}
              label="Receipt"
              colorPalette="green"
            />
          </VStack>
        ) : (
          "-"
        )}
      </Table.Cell>

      <Table.Cell>
        <Badge
          colorPalette={isUnderVerification ? "orange" : "green"}
          fontWeight="500"
        >
          {isUnderVerification ? "Under Verification" : "Received"}
        </Badge>
      </Table.Cell>
    </Table.Row>
  );
};

// ============================================
// File Preview Button
// ============================================

const FilePreviewButton = ({
  files,
  label,
  colorPalette,
}: {
  files: PaymentPreviewFile[];
  label: string;
  colorPalette: "blue" | "green";
}) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <ChakraButton
        size="xs"
        colorPalette={colorPalette}
        variant="subtle"
        onClick={() => setOpen(true)}
      >
        {label} ({files.length})
      </ChakraButton>

      {open && (
        <FilePreviewDialog files={files} onClose={() => setOpen(false)} />
      )}
    </>
  );
};

// ============================================
// File Preview Dialog
// Supports Single and Multiple Files
// ============================================

const FilePreviewDialog = ({
  files,
  onClose,
}: {
  files: PaymentPreviewFile[];
  onClose: () => void;
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const AnchorButton = chakra("a");
  const activeFile = files[activeIndex];

  const previousFile = () => {
    setActiveIndex((prev) => Math.max(0, prev - 1));
  };

  const nextFile = () => {
    setActiveIndex((prev) => Math.min(files.length - 1, prev + 1));
  };

  if (!activeFile) return null;

  return (
    <DialogRoot
      open
      onOpenChange={(details) => {
        if (!details.open) onClose();
      }}
      size="cover"
    >
      <DialogContent
        w="full"
        h="full"
        maxW="100%"
        borderRadius="0"
        bg="white"
        _dark={{ bg: "gray.950" }}
      >
        <DialogHeader borderBottomWidth="1px">
          <VStack align="stretch" gap="2">
            <HStack justify="space-between" pr="8">
              <VStack align="start" gap="0">
                <DialogTitle fontSize="md">File Preview</DialogTitle>

                <Text fontSize="xs" color="gray.500">
                  {activeFile.fileName}
                </Text>
              </VStack>

              <Badge colorPalette="blue">
                {activeIndex + 1} / {files.length}
              </Badge>
            </HStack>

            {files.length > 1 && (
              <HStack gap="2" wrap="wrap">
                {files.map((file, index) => (
                  <ChakraButton
                    key={`${file.fileName}-${index}`}
                    size="xs"
                    variant={activeIndex === index ? "solid" : "outline"}
                    colorPalette="blue"
                    onClick={() => setActiveIndex(index)}
                  >
                    {index + 1}. {file.fileName}
                  </ChakraButton>
                ))}
              </HStack>
            )}
          </VStack>

          <DialogCloseTrigger />
        </DialogHeader>

        <DialogBody
          w="full"
          h="full"
          p={{ base: "2", sm: "4" }}
          overflow="hidden"
        >
          <VStack w="full" h="full" gap="3">
            <HStack w="full" justify="space-between" flexShrink={0}>
              <ChakraButton
                size="sm"
                variant="outline"
                onClick={previousFile}
                disabled={activeIndex === 0}
              >
                Previous
              </ChakraButton>

              <ChakraButton
                size="sm"
                variant="outline"
                onClick={nextFile}
                disabled={activeIndex === files.length - 1}
              >
                Next
              </ChakraButton>
            </HStack>

            <Box
              w="full"
              flex="1"
              minH="0"
              overflow="auto"
              display="flex"
              alignItems="center"
              justifyContent="center"
              bg="gray.100"
              _dark={{ bg: "gray.900" }}
              borderRadius="md"
            >
              {isImageFile(activeFile) ? (
                <Image
                  src={activeFile.url}
                  alt={activeFile.fileName}
                  maxW="full"
                  maxH="full"
                  objectFit="contain"
                />
              ) : isPdfFile(activeFile) ? (
                <iframe
                  src={activeFile.url}
                  title={activeFile.fileName}
                  width="100%"
                  height="100%"
                  style={{ border: "none" }}
                />
              ) : (
                <VStack gap="3" p="4">
                  <FaFilePdf size={40} />

                  <Text fontWeight="600">
                    Preview is not available for this file type.
                  </Text>

                  <AnchorButton
                    href={activeFile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    colorPalette="blue"
                    fontSize="sm"
                    fontWeight="medium"
                    px="3"
                    py="2"
                    borderRadius="md"
                    bg="blue.500"
                    color="white"
                    _hover={{ bg: "blue.600" }}
                  >
                    Open File
                  </AnchorButton>
                </VStack>
              )}
            </Box>

            <HStack w="full" justify="space-between" flexShrink={0}>
              <Text fontSize="xs" color="gray.500">
                {activeFile.fileType}
              </Text>

              <AnchorButton
                href={activeFile.url}
                target="_blank"
                rel="noopener noreferrer"
                fontSize="sm"
                fontWeight="medium"
                px="3"
                py="2"
                borderWidth="1px"
                borderColor="blue.500"
                borderRadius="md"
                color="blue.500"
                _hover={{ bg: "blue.50" }}
                _dark={{ _hover: { bg: "gray.800" } }}
              >
                Open in New Tab
              </AnchorButton>
            </HStack>
          </VStack>
        </DialogBody>
      </DialogContent>
    </DialogRoot>
  );
};
