
import { useEffect, useState } from "react";
import {
  Box,
  Image,
  Text,
  VStack,
  HStack,
  Button,
  Skeleton,
  EmptyState,
} from "@chakra-ui/react";
import { LuFileImage, LuZoomIn, LuZoomOut, LuRotateCcw } from "react-icons/lu";

import { useBookingData } from "@/hooks/BookingDataProvider";
import { CustomerPortalService } from "@/services/allservices.service";
import type { CustomerFloorPlanResponse } from "@/types/alltypes.types";
import { PageLoader } from "@/components/PageLoader";
import { showErrorToast } from "@/utils/HelperFunctions";
import type { ErrorToastType } from "@/utils/crmTypes";

import {
  useRef,
  type MouseEventHandler,
  type TouchEventHandler,
  type WheelEventHandler,
} from "react";

const FloorPlanMain = () => {
  const { selectedBookingId } = useBookingData();

  const [floorPlan, setFloorPlan] =
    useState<CustomerFloorPlanResponse | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!selectedBookingId) {
      setFloorPlan(null);
      setLoading(false);
      return;
    }

    let cancelled = false;

    const getFloorPlan = async () => {
      try {
        setLoading(true);
        setError(false);
        setFloorPlan(null);

        const response =
          await CustomerPortalService.getFloorPlan(selectedBookingId);

        if (!cancelled) {
          setFloorPlan(response);
        }
      } catch (err) {
        console.error("Error fetching floor plan:", err);

        if (!cancelled) {
          setError(true);
          showErrorToast(err as ErrorToastType);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    getFloorPlan();

    return () => {
      cancelled = true;
    };
  }, [selectedBookingId]);

  if (loading) {
    return (
      <Box w="full" h="60vh">
        <PageLoader />
      </Box>
    );
  }

  if (error) {
    return (
      <EmptyState.Root size="md">
        <EmptyState.Content>
          <EmptyState.Indicator>
            <LuFileImage />
          </EmptyState.Indicator>
          <EmptyState.Title>
            Unable to load floor plan
          </EmptyState.Title>
          <EmptyState.Description>
            Please try again later.
          </EmptyState.Description>
        </EmptyState.Content>
      </EmptyState.Root>
    );
  }

  if (!floorPlan?.url) {
    return (
      <EmptyState.Root size="md">
        <EmptyState.Content>
          <EmptyState.Indicator>
            <LuFileImage />
          </EmptyState.Indicator>
          <EmptyState.Title>
            Floor Plan Not Available
          </EmptyState.Title>
          <EmptyState.Description>
            No floor plan has been uploaded for this booking.
          </EmptyState.Description>
        </EmptyState.Content>
      </EmptyState.Root>
    );
  }

  return (
    <VStack w="full" align="stretch" gap={4}>
      <HStack justify="space-between" flexWrap="wrap">
        <VStack align="start" gap={1}>
          <Text fontSize="lg" fontWeight="semibold">
            Floor Plan
          </Text>

          <HStack gap={2} color="fg.muted" fontSize="sm">
            <Text>Unit: {floorPlan.unitNumber}</Text>

            {floorPlan.flatType && (
              <>
                <Text>•</Text>
                <Text>{floorPlan.flatType}</Text>
              </>
            )}
          </HStack>
        </VStack>
      </HStack>

      <ImageViewer src={floorPlan.url} />
    </VStack>
  );
};

export default FloorPlanMain;

interface ImageViewerProps {
  src: string;
  width?: string;
  height?: string;
}

const ImageViewer = ({
  src,
  width = "100%",
  height = "80vh",
}: ImageViewerProps) => {
  const [scale, setScale] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [lastPos, setLastPos] = useState({ x: 0, y: 0 });
  const [lastDistance, setLastDistance] = useState<number | null>(null);

  const [imageLoading, setImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);

  const resetView = () => {
    setScale(1);
    setPos({ x: 0, y: 0 });
    setIsDragging(false);
    setLastDistance(null);
  };

  const handleZoomIn = () => {
    setScale((prev) => Math.min(4, prev + 0.2));
  };

  const handleZoomOut = () => {
    setScale((prev) => Math.max(0.5, prev - 0.2));
  };

  const handleWheel: WheelEventHandler<HTMLDivElement> = (e) => {
    e.preventDefault();

    setScale((prev) => {
      const nextScale = prev - e.deltaY * 0.001;
      return Math.min(Math.max(0.5, nextScale), 4);
    });
  };

  const handleMouseDown: MouseEventHandler<HTMLDivElement> = (e) => {
    if (e.button !== 0) return;

    e.preventDefault();
    setIsDragging(true);

    setLastPos({
      x: e.clientX - pos.x,
      y: e.clientY - pos.y,
    });
  };

  const handleMouseMove: MouseEventHandler<HTMLDivElement> = (e) => {
    if (!isDragging) return;

    setPos({
      x: e.clientX - lastPos.x,
      y: e.clientY - lastPos.y,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const getDistance = (touches: React.TouchList) => {
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;

    return Math.sqrt(dx * dx + dy * dy);
  };

  const handleTouchStart: TouchEventHandler<HTMLDivElement> = (e) => {
    if (e.touches.length === 1) {
      setIsDragging(true);

      setLastPos({
        x: e.touches[0].clientX - pos.x,
        y: e.touches[0].clientY - pos.y,
      });
    } else if (e.touches.length === 2) {
      setIsDragging(false);
      setLastDistance(getDistance(e.touches));
    }
  };

  const handleTouchMove: TouchEventHandler<HTMLDivElement> = (e) => {
    if (e.touches.length === 1 && isDragging) {
      setPos({
        x: e.touches[0].clientX - lastPos.x,
        y: e.touches[0].clientY - lastPos.y,
      });
    } else if (e.touches.length === 2) {
      const distance = getDistance(e.touches);

      if (lastDistance !== null && lastDistance > 0) {
        setScale((prev) => {
          const nextScale = prev * (distance / lastDistance);
          return Math.min(Math.max(0.5, nextScale), 4);
        });
      }

      setLastDistance(distance);
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    setLastDistance(null);
  };

  return (
    <VStack w="full" align="stretch" gap={3}>
      <HStack justify="end" gap={2}>
        <Button
          size="sm"
          variant="outline"
          onClick={handleZoomOut}
          disabled={scale <= 0.5}
        >
          <LuZoomOut />
        </Button>

        <Text fontSize="xs" minW="45px" textAlign="center">
          {Math.round(scale * 100)}%
        </Text>

        <Button
          size="sm"
          variant="outline"
          onClick={handleZoomIn}
          disabled={scale >= 4}
        >
          <LuZoomIn />
        </Button>

        <Button
          size="sm"
          variant="outline"
          onClick={resetView}
        >
          <LuRotateCcw />
          Reset
        </Button>
      </HStack>

      <Box
        ref={containerRef}
        w={width}
        h={height}
        minH="400px"
        borderRadius="lg"
        overflow="hidden"
        border="1px solid"
        borderColor="border"
        position="relative"
        cursor={isDragging ? "grabbing" : "grab"}
        bg="gray.50"
        _dark={{ bg: "gray.900" }}
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{ touchAction: "none" }}
      >
        {imageLoading && (
          <Skeleton
            position="absolute"
            inset={0}
            w="full"
            h="full"
          />
        )}

        {imageError ? (
          <Box
            position="absolute"
            inset={0}
            display="flex"
            alignItems="center"
            justifyContent="center"
          >
            <Text color="fg.muted">
              Unable to load floor plan image.
            </Text>
          </Box>
        ) : (
          <Image
            key={src}
            src={src}
            alt="Floor plan"
            draggable={false}
            onLoad={() => setImageLoading(false)}
            onError={() => {
              setImageLoading(false);
              setImageError(true);
            }}
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              maxWidth: "100%",
              maxHeight: "100%",
              objectFit: "contain",
              transform: `translate(calc(-50% + ${pos.x}px), calc(-50% + ${pos.y}px)) scale(${scale})`,
              transformOrigin: "center",
              userSelect: "none",
              pointerEvents: "none",
              transition: isDragging ? "none" : "transform 0.1s ease",
            }}
          />
        )}
      </Box>

      <Text fontSize="xs" color="fg.muted" textAlign="center">
        Scroll to zoom • Drag to move • Pinch to zoom on mobile
      </Text>
    </VStack>
  );
};
