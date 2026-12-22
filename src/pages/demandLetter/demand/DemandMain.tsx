import { useEffect, useState } from "react";
import {
  Box,
  HStack,
  Span,
  Text,
  VStack,
} from "@chakra-ui/react";
import toast from "react-hot-toast";

import { PageLoader } from "@/components/PageLoader";
import { useBookingData } from "@/hooks/BookingDataProvider";
import { useAuthStore } from "@/store/useAuthStrore";
import { CustomerPortalService } from "@/services/allservices.service";

import type {
  CustomerDemandItem,
  CustomerDemandsResponse,
} from "@/types/alltypes.types";

import type { PreviewFile } from "@/pages/agrementProgress/CustomerFilePreview";
import CustomerFilePreview from "@/pages/agrementProgress/CustomerFilePreview";
import ErrorPage from "@/lib/errorBoundary/ErrorPage";

import DemandTable from "./DemandTable";

// Type guard: ensures file URL is a non-empty string.
const isValidFile = (
  file: NonNullable<CustomerDemandItem["files"]>[number],
): file is NonNullable<CustomerDemandItem["files"]>[number] & {
  url: string;
} => Boolean(file.url);

const DemandMain = () => {
  const { selectedBookingId, selectedBooking } = useBookingData();
  const customer = useAuthStore((state) => state.customer);

  const [demandData, setDemandData] =
    useState<CustomerDemandsResponse | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [previewFiles, setPreviewFiles] =
    useState<PreviewFile[] | null>(null);

  useEffect(() => {
    if (!selectedBookingId) {
      setDemandData(null);
      setLoading(false);
      setError(false);
      setPreviewFiles(null);
      return;
    }

    let cancelled = false;

    const getDemandData = async () => {
      try {
        setLoading(true);
        setError(false);
        setPreviewFiles(null);

        const response =
          await CustomerPortalService.getDemands(selectedBookingId);

        if (!cancelled) {
          setDemandData(response);
        }
      } catch (err) {
        console.error("Error fetching demand data:", err);

        if (!cancelled) {
          setError(true);
          toast.error("Unable to load demand details");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    void getDemandData();

    return () => {
      cancelled = true;
    };
  }, [selectedBookingId]);

  const fileBtnHandler = (item: CustomerDemandItem) => {
    const files: PreviewFile[] = (item.files ?? [])
      .filter(isValidFile)
      .map((file) => ({
        fileName: file.fileName,
        fileType: file.fileType,
        url: file.url,
      }));

    if (!files.length) {
      toast.error("No files available for this demand");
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
      <ErrorPage title="Error Occurred While Fetching Demand Data" />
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

  return (
    <VStack
      w="full"
      h="full"
      align="start"
      p={{ base: 0, sm: 2 }}
      gap={4}
    >
      <HStack
        w="full"
        justify="space-between"
        overflowX="auto"
        overflowY="hidden"
        py={1}
      >
        <HStack fontSize="sm" gap={2}>
          <Text textWrap="nowrap" color="fg.muted">
            Client Name:
            <Span color="green.600" ps={2} fontWeight="500">
              {customer?.name ?? "NA"}
            </Span>
          </Text>

          <Text textWrap="nowrap" ps={4} color="fg.muted">
            Unit Number:
            <Span color="green.600" ps={2} fontWeight="500">
              {selectedBooking?.unit?.unitNumber ?? "NA"}
            </Span>
          </Text>
        </HStack>

        <HStack fontSize="sm" gap={2}>
          <Text textWrap="nowrap" ps={4} color="fg.muted">
            Current Construction Stage:
            <Span color="green.600" ps={2} fontWeight="500">
              {demandData?.currentConstructionStage ?? "NA"}
            </Span>
          </Text>
        </HStack>
      </HStack>

      <DemandTable
        demands={demandData?.demands ?? []}
        fileBtnHandler={fileBtnHandler}
      />
    </VStack>
  );
};

export default DemandMain;