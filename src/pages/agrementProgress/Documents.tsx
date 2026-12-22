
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
import {
  LuFile,
  LuFileText,
  LuFolderOpen,
  LuFileX,
} from "react-icons/lu";
import toast from "react-hot-toast";

import { useBookingData } from "@/hooks/BookingDataProvider";
import { CustomerPortalService } from "@/services/allservices.service";
import type {
  CustomerDocumentsResponse,
} from "@/types/alltypes.types";

import CustomerFilePreview, {
  type PreviewFile,
} from "./CustomerFilePreview";

import ErrorPage from "@/lib/errorBoundary/ErrorPage";

const formatFileSize = (size: number | null) => {
  if (size === null || size === undefined) return "Size unavailable";

  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;

  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
};

const Documents = () => {
  const { selectedBookingId } = useBookingData();

  const [folders, setFolders] =
    useState<CustomerDocumentsResponse>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [preview, setPreview] = useState<PreviewFile[] | null>(null);

  useEffect(() => {
    if (!selectedBookingId) {
      setFolders([]);
      setLoading(false);
      return;
    }

    let cancelled = false;

    const fetchDocuments = async () => {
      setLoading(true);
      setError(false);
      setPreview(null);

      try {
        const response =
          await CustomerPortalService.getDocuments(selectedBookingId);

        if (!cancelled) {
          setFolders(response ?? []);
        }
      } catch (err) {
        console.error("Error fetching documents:", err);

        if (!cancelled) {
          setError(true);
          toast.error("Unable to load documents");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchDocuments();

    return () => {
      cancelled = true;
    };
  }, [selectedBookingId]);

  const openPreview = (files: PreviewFile[]) => {
    const validFiles = files.filter((file) => file.url);

    if (!validFiles.length) {
      toast.error("File preview is not available");
      return;
    }

    setPreview(validFiles);
  };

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
          <Skeleton key={index} height="140px" rounded="lg" />
        ))}
      </Grid>
    );
  }

  if (error) {
    return <ErrorPage />;
  }

  if (preview) {
    return (
      <CustomerFilePreview
        files={preview}
        onClose={() => setPreview(null)}
      />
    );
  }

  if (!folders.length) {
    return (
      <EmptyState.Root size="md">
        <EmptyState.Content>
          <EmptyState.Indicator>
            <LuFileX />
          </EmptyState.Indicator>
          <VStack textAlign="center">
            <EmptyState.Title>
              Documents Not Available
            </EmptyState.Title>
            <EmptyState.Description>
              No documents have been uploaded for this booking.
            </EmptyState.Description>
          </VStack>
        </EmptyState.Content>
      </EmptyState.Root>
    );
  }

  return (
    <VStack w="full" align="stretch" gap={6}>
      {folders.map((folder) => (
        <Box
          key={folder.key}
          p={5}
          borderWidth="1px"
          borderRadius="lg"
          bg="bg.panel"
        >
          <HStack justify="space-between" mb={4}>
            <HStack gap={2}>
              <LuFolderOpen size={22} />
              <Text fontWeight="semibold" fontSize="lg">
                {folder.name}
              </Text>
            </HStack>

            <Badge colorPalette="teal">
              {folder.files.length} files
            </Badge>
          </HStack>

          {!folder.files.length ? (
            <Text fontSize="sm" color="fg.muted">
              No files in this folder.
            </Text>
          ) : (
            <Grid
              gap={3}
              templateColumns={{
                base: "1fr",
                sm: "repeat(2, 1fr)",
                lg: "repeat(3, 1fr)",
              }}
            >
              {folder.files.map((item) => {
                const file: PreviewFile = {
                  fileName: item.fileName,
                  fileType: item.fileType,
                  url: item.url ?? "",
                };

                return (
                  <HStack
                    key={item.id}
                    p={3}
                    borderWidth="1px"
                    rounded="md"
                    justify="space-between"
                    align="center"
                    gap={3}
                  >
                    <HStack minW={0} gap={3}>
                      <Box
                        p={2}
                        bg="bg.muted"
                        rounded="md"
                      >
                        {item.fileType?.includes("pdf") ? (
                          <LuFileText size={20} />
                        ) : (
                          <LuFile size={20} />
                        )}
                      </Box>

                      <VStack align="start" gap={0} minW={0}>
                        <Text
                          fontSize="sm"
                          fontWeight="medium"
                          lineClamp={1}
                          title={item.fileName}
                        >
                          {item.fileName || "Unknown file"}
                        </Text>

                        <Text fontSize="xs" color="fg.muted">
                          {formatFileSize(item.size)}
                        </Text>

                        {item.date && (
                          <Text fontSize="xs" color="fg.muted">
                            {new Date(item.date).toLocaleDateString()}
                          </Text>
                        )}
                      </VStack>
                    </HStack>

                    <Button
                      size="sm"
                      variant="outline"
                      disabled={!item.url}
                      onClick={() => openPreview([file])}
                    >
                      View
                    </Button>
                  </HStack>
                );
              })}
            </Grid>
          )}
        </Box>
      ))}
    </VStack>
  );
};

export default Documents;
