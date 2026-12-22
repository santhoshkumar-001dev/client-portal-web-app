
import { useEffect, useState } from "react";
import {
  Box,
  FormatNumber,
  HStack,
  LocaleProvider,
  Span,
  Text,
  VStack,
  Table,
} from "@chakra-ui/react";
import { Button } from "@/components/ui/button";
import { BsDatabaseX } from "react-icons/bs";
import toast from "react-hot-toast";

import { PageLoader } from "@/components/PageLoader";
import { useBookingData } from "@/hooks/BookingDataProvider";
import { useAuthStore } from "@/store/useAuthStrore";
import { CustomerPortalService } from "@/services/allservices.service";
import type {
  CustomerInterestStatement,
  CustomerInterestResponse,
} from "@/types/alltypes.types";
import type { PreviewFile } from "@/pages/agrementProgress/CustomerFilePreview";
import { EmptyState } from "@/components/ui/empty-state";
import ErrorPage from "@/lib/errorBoundary/ErrorPage";
import CustomerFilePreview from "@/pages/agrementProgress/CustomerFilePreview";

const formatDate = (value?: string | null) => {
  if (!value) return "NA";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "NA";

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const InterestLetter = () => {
  const { selectedBookingId, selectedBooking } = useBookingData();
  const customer = useAuthStore((state) => state.customer);

  const [interestData, setInterestData] =
    useState<CustomerInterestResponse | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [previewFiles, setPreviewFiles] =
    useState<PreviewFile[] | null>(null);

  useEffect(() => {
    if (!selectedBookingId) {
      setInterestData(null);
      setLoading(false);
      return;
    }

    let cancelled = false;

    const getInterestData = async () => {
      try {
        setLoading(true);
        setError(false);
        setPreviewFiles(null);

        const response =
          await CustomerPortalService.getInterest(selectedBookingId);

        if (!cancelled) {
          setInterestData(response);
        }
      } catch (err) {
        console.error("Error fetching interest details:", err);

        if (!cancelled) {
          setError(true);
          toast.error("Unable to load interest details");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    getInterestData();

    return () => {
      cancelled = true;
    };
  }, [selectedBookingId]);

  const fileBtnHandler = (item: CustomerInterestStatement) => {
    const files: PreviewFile[] = (item.files ?? [])
      .filter((file) => !!file.url)
      .map((file) => ({
        fileName: file.fileName,
        fileType: file.fileType,
        url: file.url,
      }));

    if (!files.length) {
      toast.error("No files available for this interest statement");
      return;
    }

    setPreviewFiles(files);
  };

  if (loading) {
    return (
      <Box w="full" h="full">
        <PageLoader />
      </Box>
    );
  }

  if (error) {
    return (
      <ErrorPage title="Error Occurred While Fetching Interest Details" />
    );
  }

  if (previewFiles) {
    return (
      <CustomerFilePreview
        files={previewFiles}
        onClose={() => setPreviewFiles(null)}
      />
    );
  }

  const statements = interestData?.statements ?? [];

  return (
    <VStack w="full" h="full" p={0} overflow="auto" align="stretch">
      <Box w="full" h="full" p={2}>
        <HStack
          w="full"
          justify="space-between"
          pb={2}
          overflowX="auto"
        >
          <HStack fontSize="sm" gap={4}>
            <Text textWrap="nowrap" color="fg.muted">
              Client Name:
              <Span color="green.600" ps={2} fontWeight="500">
                {customer?.name ?? "NA"}
              </Span>
            </Text>

            <Text textWrap="nowrap" color="fg.muted">
              Unit Number:
              <Span color="green.600" ps={2} fontWeight="500">
                {selectedBooking?.unit?.unitNumber ?? "NA"}
              </Span>
            </Text>
          </HStack>
        </HStack>

        {!statements.length ? (
          <EmptyState
            textAlign="center"
            title="No Interest Data!"
            size="lg"
            icon={<BsDatabaseX />}
          />
        ) : (
          <Box w="full" overflowX="auto">
            <Table.Root
              borderRadius="sm"
              size="sm"
              w="full"
              variant="outline"
              rounded="lg"
              stickyHeader
            >
              <Table.Header>
                <Table.Row textWrap="nowrap">
                  <Table.ColumnHeader>
                    Booked On
                  </Table.ColumnHeader>

                  <Table.ColumnHeader>
                    Particulars
                  </Table.ColumnHeader>

                  <Table.ColumnHeader>
                    Total Flat Cost
                  </Table.ColumnHeader>

                  <Table.ColumnHeader>
                    Last Closing Balance
                  </Table.ColumnHeader>

                  <Table.ColumnHeader>
                    Interest Amount
                  </Table.ColumnHeader>

                  <Table.ColumnHeader>
                    Interest Waived
                  </Table.ColumnHeader>

                  <Table.ColumnHeader>
                    GST
                  </Table.ColumnHeader>

                  <Table.ColumnHeader>
                    Total Interest
                  </Table.ColumnHeader>

                  <Table.ColumnHeader>
                    Raised By
                  </Table.ColumnHeader>

                  <Table.ColumnHeader>
                    Raised On
                  </Table.ColumnHeader>

                  <Table.ColumnHeader>
                    File
                  </Table.ColumnHeader>
                </Table.Row>
              </Table.Header>

              <Table.Body>
                {statements.map((item) => (
                  <Table.Row key={item.id}>
                    <Table.Cell textWrap="nowrap">
                      {formatDate(item.bookedOn)}
                    </Table.Cell>

                    <Table.Cell textWrap="nowrap">
                      {item.particulars ||
                        (item.statementNo
                          ? `Interest ${item.statementNo}`
                          : "—")}
                    </Table.Cell>

                    <Table.Cell textWrap="nowrap">
                      <Amount value={item.totalFlatCost} />
                    </Table.Cell>

                    <Table.Cell textWrap="nowrap">
                      <Amount value={item.lastClosingBalance} />
                    </Table.Cell>

                    <Table.Cell textWrap="nowrap">
                      <Amount value={item.interestAmount} />
                    </Table.Cell>

                    <Table.Cell textWrap="nowrap">
                      <Amount value={item.interestWaived} />
                    </Table.Cell>

                    <Table.Cell textWrap="nowrap">
                      <Amount value={item.gstAmount} />
                    </Table.Cell>

                    <Table.Cell textWrap="nowrap">
                      <Amount value={item.totalInterest} />
                    </Table.Cell>

                    <Table.Cell textWrap="nowrap">
                      {item.raisedBy ?? "—"}
                    </Table.Cell>

                    <Table.Cell textWrap="nowrap">
                      {formatDate(item.raisedOn)}
                    </Table.Cell>

                    <Table.Cell textWrap="nowrap">
                      <Button
                        size="xs"
                        px={4}
                        colorPalette="yellow"
                        disabled={!item.files?.some((file) => file.url)}
                        onClick={() => fileBtnHandler(item)}
                      >
                        File
                        {item.files?.length
                          ? ` (${item.files.length})`
                          : ""}
                      </Button>
                    </Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table.Root>
          </Box>
        )}
      </Box>
    </VStack>
  );
};

const Amount = ({
  value,
}: {
  value: number | null | undefined;
}) => {
  if (value === null || value === undefined) {
    return <>—</>;
  }

  return (
    <LocaleProvider locale="en-IN">
      <FormatNumber
        style="currency"
        currency="INR"
        value={value}
      />
    </LocaleProvider>
  );
};

export default InterestLetter;
