
import { useEffect, useMemo, useState } from "react";
import {
  Box,
  Button,
  HStack,
  Image,
  Text,
  VStack,
} from "@chakra-ui/react";
import {
  LuChevronLeft,
  LuChevronRight,
  LuDownload,
  LuFile,
  LuRotateCw,
} from "react-icons/lu";
import {
  MdOutlineFullscreen,
  MdOutlineFullscreenExit,
} from "react-icons/md";

export interface PreviewFile {
  fileName: string;
  fileType: string;
  url: string;
}

interface CustomerFilePreviewProps {
  files: PreviewFile[];
  onClose: () => void;
}

const CustomerFilePreview = ({
  files,
  onClose,
}: CustomerFilePreviewProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const activeFile = useMemo(
    () => files[activeIndex],
    [files, activeIndex],
  );

  const isImage = activeFile?.fileType?.startsWith("image/");
  const isPdf = activeFile?.fileType?.includes("pdf");

  useEffect(() => {
    setRotation(0);
    setIsFullScreen(false);
    setIsLoading(true);
    setHasError(false);
  }, [activeIndex]);

  const handlePrevious = () => {
    setActiveIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => Math.min(files.length - 1, prev + 1));
  };

  const handleDownload = async () => {
    if (!activeFile?.url) return;

    try {
      const response = await fetch(activeFile.url);

      if (!response.ok) {
        throw new Error("Unable to download file");
      }

      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = activeFile.fileName || "download";
      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error("File download failed:", error);
      window.open(activeFile.url, "_blank", "noopener,noreferrer");
    }
  };

  if (!activeFile) return null;

  return (
    <VStack w="full" align="stretch" gap={4}>
      <HStack justify="space-between" align="center" flexWrap="wrap">
        <VStack align="start" gap={1}>
          <Button size="sm" variant="outline" onClick={onClose}>
            <LuChevronLeft />
            Back to files
          </Button>

          <Text fontSize="sm" fontWeight="medium" wordBreak="break-word">
            {activeFile.fileName || "Unknown file"}
          </Text>

          {files.length > 1 && (
            <Text fontSize="xs" color="fg.muted">
              File {activeIndex + 1} of {files.length}
            </Text>
          )}
        </VStack>

        <HStack>
          {isImage && (
            <>
              <Button
                size="sm"
                variant="subtle"
                onClick={() =>
                  setIsFullScreen((prev) => !prev)
                }
                title="Toggle fullscreen"
              >
                {isFullScreen ? (
                  <MdOutlineFullscreenExit />
                ) : (
                  <MdOutlineFullscreen />
                )}
              </Button>

              <Button
                size="sm"
                variant="subtle"
                onClick={() =>
                  setRotation((prev) => (prev + 90) % 360)
                }
                title="Rotate image"
              >
                <LuRotateCw />
              </Button>
            </>
          )}

          <Button
            size="sm"
            colorPalette="green"
            variant="subtle"
            onClick={handleDownload}
          >
            <LuDownload />
            Download
          </Button>
        </HStack>
      </HStack>

      <Box
        position="relative"
        w="full"
        h={isFullScreen ? "calc(100vh - 160px)" : "75vh"}
        minH="400px"
        bg="gray.100"
        _dark={{ bg: "gray.900" }}
        rounded="lg"
        overflow="hidden"
        display="flex"
        alignItems="center"
        justifyContent="center"
      >
        {isLoading && (
          <Text position="absolute" color="fg.muted">
            Loading preview...
          </Text>
        )}

        {hasError ? (
          <VStack>
            <LuFile size={36} />
            <Text>Unable to preview this file.</Text>
            <Button size="sm" onClick={handleDownload}>
              Download file
            </Button>
          </VStack>
        ) : isImage ? (
          <Image
            key={activeFile.url}
            src={activeFile.url}
            alt={activeFile.fileName}
            maxW="100%"
            maxH="100%"
            objectFit={isFullScreen ? "cover" : "contain"}
            transform={`rotate(${rotation}deg)`}
            transition="transform 0.2s ease"
            onLoad={() => setIsLoading(false)}
            onError={() => {
              setIsLoading(false);
              setHasError(true);
            }}
          />
        ) : isPdf ? (
          <iframe
            key={activeFile.url}
            src={activeFile.url}
            title={activeFile.fileName}
            width="100%"
            height="100%"
            style={{ border: "none" }}
            onLoad={() => setIsLoading(false)}
          />
        ) : (
          <VStack>
            <LuFile size={36} />
            <Text>This file type cannot be previewed.</Text>
            <Button size="sm" onClick={handleDownload}>
              Download file
            </Button>
          </VStack>
        )}
      </Box>

      {files.length > 1 && (
        <HStack justify="center" gap={3}>
          <Button
            size="sm"
            variant="outline"
            disabled={activeIndex === 0}
            onClick={handlePrevious}
          >
            <LuChevronLeft />
            Previous
          </Button>

          <HStack gap={1} flexWrap="wrap" justify="center">
            {files.map((file, index) => (
              <Button
                key={`${file.url}-${index}`}
                size="xs"
                variant={index === activeIndex ? "solid" : "outline"}
                colorPalette={index === activeIndex ? "teal" : "gray"}
                onClick={() => setActiveIndex(index)}
              >
                {index + 1}
              </Button>
            ))}
          </HStack>

          <Button
            size="sm"
            variant="outline"
            disabled={activeIndex === files.length - 1}
            onClick={handleNext}
          >
            Next
            <LuChevronRight />
          </Button>
        </HStack>
      )}
    </VStack>
  );
};

export default CustomerFilePreview;
