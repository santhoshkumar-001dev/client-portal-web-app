import { useEffect, useState } from "react";
import {
  Box,
  EmptyState,
  VStack,
} from "@chakra-ui/react";
import { GrDocumentStore } from "react-icons/gr";

import { PageLoader } from "@/components/PageLoader";
import ErrorPage from "@/lib/errorBoundary/ErrorPage";
import { useBookingData } from "@/hooks/BookingDataProvider";
import { CustomerPortalService } from "@/services/allservices.service";
import { showErrorToast } from "@/utils/HelperFunctions";
import type {
  CustomerCostSheetResponse,
} from "@/types/alltypes.types";

import SheetDetails from "./SheetDetails";

const CostSheet = () => {
  const { bookings, selectedBookingId } = useBookingData();

  const [costSheet, setCostSheet] =
    useState<CustomerCostSheetResponse | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const selectedBooking =
    bookings.find(
      (booking) => booking.bookingId === selectedBookingId,
    ) ?? bookings[0];

  useEffect(() => {
    let isMounted = true;

    const getCostSheet = async () => {
      if (!selectedBooking?.bookingId) {
        setCostSheet(null);
        setLoading(false);
        setError(false);
        return;
      }

      setLoading(true);
      setError(false);
      setCostSheet(null);

      try {
        const response =
          await CustomerPortalService.getCostSheet(
            selectedBooking.bookingId,
          );

        if (!isMounted) return;

        if (response.available) {
          setCostSheet(response);
        } else {
          setCostSheet(null);
        }
      } catch (err) {
        if (!isMounted) return;

        setCostSheet(null);
        setError(true);
        showErrorToast(err);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    getCostSheet();

    return () => {
      isMounted = false;
    };
  }, [selectedBooking?.bookingId]);

  if (loading) {
    return (
      <Box w="full" h="full" minH="60vh">
        <PageLoader />
      </Box>
    );
  }

  if (error) {
    return (
      <ErrorPage title="Error occurred while fetching Cost Sheet details" />
    );
  }

  if (costSheet?.available) {
    return <SheetDetails costSheet={costSheet} />;
  }

  return (
    <EmptyState.Root size="lg" h="full" minH="60vh">
      <EmptyState.Content>
        <EmptyState.Indicator>
          <GrDocumentStore color="red" />
        </EmptyState.Indicator>

        <VStack textAlign="center" gap={2}>
          <EmptyState.Title color="red">
            Cost Sheet Not Available
          </EmptyState.Title>

          <EmptyState.Description>
            {costSheet?.message ??
              "Cost sheet has not been generated yet."}
          </EmptyState.Description>
        </VStack>
      </EmptyState.Content>
    </EmptyState.Root>
  );
};

export default CostSheet;