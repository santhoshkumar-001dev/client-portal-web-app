import { useEffect, useState } from "react";
import { Box, Text, VStack } from "@chakra-ui/react";
import { RiInformation2Line } from "react-icons/ri";

import { PageLoader } from "@/components/PageLoader";
import { useBookingData } from "@/hooks/BookingDataProvider";
import { useAuthStore } from "@/store/useAuthStrore";
import { CustomerPortalService } from "@/services/allservices.service";
import { showErrorToast } from "@/utils/HelperFunctions";
import type {
  CustomerBookingFormApplicant,
} from "@/types/alltypes.types";

import { ViewBookingFrom } from "./ViewBookingFrom";

const BookingFormMain = () => {
  const {
    bookings,
    selectedBookingId,
  } = useBookingData();

  const customer = useAuthStore((state) => state.customer);

  const [applicants, setApplicants] = useState<
    CustomerBookingFormApplicant[]
  >([]);

  const [pageLoading, setPageLoading] = useState(true);

  const selectedBooking =
    bookings.find(
      (booking) => booking.bookingId === selectedBookingId,
    ) ?? bookings[0];

  useEffect(() => {
    let isMounted = true;

    const getBookingForm = async () => {
      if (!selectedBooking?.bookingId) {
        setApplicants([]);
        setPageLoading(false);
        return;
      }

      setPageLoading(true);

      try {
        const response =
          await CustomerPortalService.getBookingForm(
            selectedBooking.bookingId,
          );

        if (!isMounted) return;

        setApplicants(
          response.submitted && Array.isArray(response.applicants)
            ? [...response.applicants].sort(
                (a, b) => a.sortOrder - b.sortOrder,
              )
            : [],
        );
      } catch (error) {
        if (isMounted) {
          setApplicants([]);
          showErrorToast(error);
        }
      } finally {
        if (isMounted) {
          setPageLoading(false);
        }
      }
    };

    getBookingForm();

    return () => {
      isMounted = false;
    };
  }, [selectedBooking?.bookingId]);

  if (pageLoading) {
    return (
      <Box w="full" h="70vh">
        <PageLoader />
      </Box>
    );
  }

  if (!selectedBooking) {
    return (
      <EmptyBookingForm message="No booking selected." />
    );
  }

  if (!applicants.length) {
    return (
      <EmptyBookingForm message="Booking form is incomplete. Please complete and submit the booking form to view the details." />
    );
  }

  return (
    <Box w="full" h="full" overflow="auto">
      <ViewBookingFrom
        applicants={applicants}
        customerName={customer?.name ?? "Customer"}
        customerEmail={customer?.email ?? ""}
        unitNumber={selectedBooking.unit?.unitNumber ?? "N/A"}
      />
    </Box>
  );
};

const EmptyBookingForm = ({
  message,
}: {
  message: string;
}) => (
  <VStack
    w="full"
    h="full"
    minH="60vh"
    justify="center"
    align="center"
    gap={3}
    px={4}
  >
    <RiInformation2Line size={30} color="gray" />
    <Text fontSize="sm" color="fg.muted" textAlign="center">
      {message}
    </Text>
  </VStack>
);

export default BookingFormMain;