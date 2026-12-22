import { useEffect, useState } from "react";
import {
  Badge,
  Box,
  Button,
  EmptyState,
  Grid,
  HStack,
  Skeleton,
  Text,
  VStack,
} from "@chakra-ui/react";
import { LuFile, LuFileX, LuFileCheck } from "react-icons/lu";
import toast from "react-hot-toast";

import { useBookingData } from "@/hooks/BookingDataProvider";
import { CustomerPortalService } from "@/services/allservices.service";

import type {
  CustomerAgreementsResponse,
  CustomerAgreementItem,
  CustomerPortalFile,
} from "@/types/alltypes.types";

import ErrorPage from "@/lib/errorBoundary/ErrorPage";
import type { PreviewFile } from "./CustomerFilePreview";
import CustomerFilePreview from "./CustomerFilePreview";

// Ensure only files with valid URLs are passed to the preview component.
const isPreviewableFile = (
  file: CustomerPortalFile,
): file is CustomerPortalFile & { url: string } => {
  return Boolean(file.url);
};

const AgreementProgress = () => {
  const { selectedBookingId } = useBookingData();

  const [agreements, setAgreements] =
    useState<CustomerAgreementsResponse | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [preview, setPreview] = useState<PreviewFile[] | null>(null);

  // Fetch agreements whenever the selected booking changes.
  useEffect(() => {
    if (!selectedBookingId) {
      setAgreements(null);
      setLoading(false);
      setError(false);
      setPreview(null);
      return;
    }

    let cancelled = false;

    const fetchAgreements = async () => {
      setLoading(true);
      setError(false);
      setPreview(null);

      try {
        const response =
          await CustomerPortalService.getAgreements(selectedBookingId);

        if (!cancelled) {
          setAgreements(response);
        }
      } catch (err) {
        console.error("Error fetching agreements:", err);

        if (!cancelled) {
          setError(true);
          toast.error("Unable to load agreements");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    void fetchAgreements();

    return () => {
      cancelled = true;
    };
  }, [selectedBookingId]);

  // Open preview with only valid files.
  const openPreview = (files: CustomerPortalFile[]) => {
    const validFiles: PreviewFile[] = files
      .filter(isPreviewableFile)
      .map((file) => ({
        ...file,
        url: file.url,
      }));

    if (!validFiles.length) {
      toast.error("No previewable files available");
      return;
    }

    setPreview(validFiles);
  };

  // Get valid agreement and signed-copy documents.
  const getAgreementFiles = (agreement: CustomerAgreementItem) => {
    return {
      document: (agreement.document ?? []).filter(isPreviewableFile),
      signedCopy: (agreement.signedCopy ?? []).filter(isPreviewableFile),
    };
  };

  // Loading state.
  if (loading) {
    return (
      <Grid
        gap={4}
        pt={8}
        w="full"
        templateColumns={{
          base: "1fr",
          md: "repeat(2, 1fr)",
        }}
      >
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} height="150px" rounded="lg" />
        ))}
      </Grid>
    );
  }

  // Error state.
  if (error) {
    return <ErrorPage />;
  }

  // File preview.
  if (preview) {
    return (
      <CustomerFilePreview
        files={preview}
        onClose={() => setPreview(null)}
      />
    );
  }

  // Empty agreements state.
  if (!agreements || agreements.items.length === 0) {
    return (
      <EmptyState.Root size="md">
        <EmptyState.Content>
          <EmptyState.Indicator>
            <LuFileX />
          </EmptyState.Indicator>

          <VStack textAlign="center">
            <EmptyState.Title>
              Agreements Not Available
            </EmptyState.Title>

            <EmptyState.Description>
              No agreements have been uploaded for this booking.
            </EmptyState.Description>
          </VStack>
        </EmptyState.Content>
      </EmptyState.Root>
    );
  }

  return (
    <VStack w="full" align="stretch" gap={6}>
      {/* Agreement progress */}
      <Box
        p={5}
        borderWidth="1px"
        borderRadius="lg"
        bg="bg.panel"
      >
        <HStack justify="space-between" mb={3}>
          <VStack align="start" gap={1}>
            <Text fontWeight="semibold" fontSize="lg">
              Agreement Progress
            </Text>

            <Text fontSize="sm" color="fg.muted">
              {agreements.completed} of {agreements.total} agreements
              completed
            </Text>
          </VStack>

          <Badge colorPalette="teal" size="lg">
            {agreements.percent}%
          </Badge>
        </HStack>

        <Box
          h="8px"
          w="full"
          bg="bg.muted"
          rounded="full"
          overflow="hidden"
        >
          <Box
            h="full"
            w={`${Math.min(100, Math.max(0, agreements.percent))}%`}
            bg="teal.500"
            rounded="full"
            transition="width 0.3s ease"
          />
        </Box>
      </Box>

      {/* Agreement cards */}
      <Grid
        gap={4}
        templateColumns={{
          base: "1fr",
          md: "repeat(2, 1fr)",
        }}
      >
        {agreements.items.map((agreement) => {
          const files = getAgreementFiles(agreement);

          return (
            <Box
              key={agreement.id}
              p={5}
              borderWidth="1px"
              borderRadius="lg"
              bg="bg.panel"
            >
              <HStack justify="space-between" align="start">
                <HStack align="start" gap={3}>
                  <Box
                    p={2}
                    bg="bg.muted"
                    rounded="md"
                  >
                    <LuFile size={22} />
                  </Box>

                  <VStack align="start" gap={1}>
                    <Text fontWeight="semibold">
                      {agreement.name}
                    </Text>

                    <Text fontSize="xs" color="fg.muted">
                      {agreement.type}
                    </Text>
                  </VStack>
                </HStack>

                <Badge
                  colorPalette={
                    agreement.status?.toLowerCase() === "completed"
                      ? "green"
                      : "orange"
                  }
                >
                  {agreement.status || "Pending"}
                </Badge>
              </HStack>

              <VStack align="stretch" gap={2} mt={5}>
                {/* Agreement document */}
                <HStack justify="space-between">
                  <Text fontSize="sm" color="fg.muted">
                    Agreement document
                  </Text>

                  <Button
                    size="sm"
                    variant="outline"
                    disabled={!files.document.length}
                    onClick={() => openPreview(files.document)}
                  >
                    <LuFile />
                    View ({files.document.length})
                  </Button>
                </HStack>

                {/* Signed copy */}
                <HStack justify="space-between">
                  <Text fontSize="sm" color="fg.muted">
                    Signed copy
                  </Text>

                  <Button
                    size="sm"
                    variant="outline"
                    colorPalette="green"
                    disabled={!files.signedCopy.length}
                    onClick={() => openPreview(files.signedCopy)}
                  >
                    <LuFileCheck />
                    View ({files.signedCopy.length})
                  </Button>
                </HStack>
              </VStack>

              {/* Agreement completion date */}
              {(agreement.signedDate || agreement.completedAt) && (
                <Text mt={4} fontSize="xs" color="fg.muted">
                  {agreement.signedDate
                    ? `Signed: ${new Date(
                        agreement.signedDate,
                      ).toLocaleDateString()}`
                    : `Completed: ${new Date(
                        agreement.completedAt!,
                      ).toLocaleDateString()}`}
                </Text>
              )}
            </Box>
          );
        })}
      </Grid>
    </VStack>
  );
};

export default AgreementProgress;