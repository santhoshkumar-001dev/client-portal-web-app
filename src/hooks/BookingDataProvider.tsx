/* eslint-disable react-refresh/only-export-components */

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import type {
  CustomerBookingListItem,
  CustomerBookingsResponse,
} from "@/types/alltypes.types";

import RootLoadingPage from "@/routes/RootLoadingPage";
import { showErrorToast } from "@/utils/HelperFunctions";
import { CustomerPortalService } from "@/services/allservices.service";

export type BannerType = {
  layout: "Portrait" | "Landscape";
  url: string;
};

export type BookingContextApiType = {
  bookings: CustomerBookingsResponse;
  project: string | null;
  userBookingData: CustomerBookingsResponse;
  userBookingToken: string | null;
  updateBookingData: (data: CustomerBookingsResponse) => void;
  selectedBookingId: string;
  setSelectedBookingId: (id: string) => void;
  selectedBooking: CustomerBookingListItem | undefined;
  bannerData: BannerType[] | null;
  setBannerData: React.Dispatch<React.SetStateAction<BannerType[] | null>>;
};

const BookingContext = createContext<BookingContextApiType | null>(null);

export const BookingDataProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [bookings, setBookings] = useState<CustomerBookingsResponse>([]);
  const [bannerData, setBannerData] = useState<BannerType[] | null>(null);
  const [selectedBookingId, setSelectedBookingId] = useState("");

  const updateBookingData = (data: CustomerBookingsResponse) => {
    setBookings(data);
  };

  useEffect(() => {
    if (!bookings.length) {
      setSelectedBookingId("");
      return;
    }

    const exists = bookings.some(
      (booking) => booking.bookingId === selectedBookingId,
    );

    if (!exists) {
      setSelectedBookingId(bookings[0].bookingId);
    }
  }, [bookings, selectedBookingId]);

  const selectedBooking =
    bookings.find((booking) => booking.bookingId === selectedBookingId) ??
    bookings[0];

  useEffect(() => {
    let isMounted = true;

    const initializeBookingData = async () => {
      setIsLoading(true);

      try {
        const response = await CustomerPortalService.getBookings();

        if (!isMounted) return;

        setBookings(response);
      } catch (error) {
        if (!isMounted) return;

        console.error("Customer bookings API error:", error);
        showErrorToast(error);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    void initializeBookingData();

    return () => {
      isMounted = false;
    };
  }, []);

  if (isLoading) {
    return <RootLoadingPage />;
  }

  return (
    <BookingContext.Provider
      value={{
        bookings,
        project: bookings[0]?.project?.name ?? null,
        userBookingData: bookings,
        userBookingToken: null,
        updateBookingData,
        selectedBookingId,
        setSelectedBookingId,
        selectedBooking,
        bannerData,
        setBannerData,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBookingData = () => {
  const context = useContext(BookingContext);

  if (!context) {
    throw new Error(
      "useBookingData must be used within BookingDataProvider",
    );
  }

  return context;
};