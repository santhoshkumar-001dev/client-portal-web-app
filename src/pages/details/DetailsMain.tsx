
import { Box, Flex, HStack, IconButton } from "@chakra-ui/react";
import { useCallback, useEffect, useState } from "react";

import InfoBook from "./InfoBook";
import Swap from "./comps/Swap";
import FlatCancel from "./comps/FlatCancel";

import {
  DialogBody,
  DialogContent,
  DialogHeader,
  DialogRoot,
  DialogTitle,
} from "@/components/ui/dialog";

import { IoClose } from "react-icons/io5";

import type { DetailsActionsTab } from "@/utils/crmTypes";

import { useBookingData } from "@/hooks/BookingDataProvider";
import { CustomerPortalService } from "@/services/allservices.service";

import { PageLoader } from "@/components/PageLoader";
import useFetchingStateHook from "@/hooks/useFetchingStateHook";
import ErrorPage from "@/lib/errorBoundary/ErrorPage";
import { showErrorToast } from "@/utils/HelperFunctions";

import type { CustomerBookingDetailResponse } from "@/types/alltypes.types";
import MyRequests from "./comps/MyRequests";

const DetailsMain = () => {
  const { selectedBookingId } = useBookingData();

  const { error, loading, setError, setLoading } =
    useFetchingStateHook();

  const [bookingDetail, setBookingDetail] =
    useState<CustomerBookingDetailResponse | null>(null);

  // Parent owns the selected action/modal state.
  const [activeTab, setActiveTab] =
    useState<DetailsActionsTab | null>(null);

  const getBookingDetails = useCallback(async () => {
    if (!selectedBookingId) {
      setBookingDetail(null);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(false);

      const response =
        await CustomerPortalService.getBookingDetail(selectedBookingId);

      setBookingDetail(response);
    } catch (err) {
      console.error("Booking details API error:", err);
      setBookingDetail(null);
      setError(true);
      showErrorToast(err);
    } finally {
      setLoading(false);
    }
  }, [selectedBookingId, setError, setLoading]);

  useEffect(() => {
    void getBookingDetails();
  }, [getBookingDetails]);

  // Receive the selected action from InfoBook.
const tabChangeHandler = useCallback((tab: DetailsActionsTab) => {
  setActiveTab(tab);
}, []);

  // Close modal.
  const modelCloseHandler = () => {
    setActiveTab(null);
  };

  // Modal content based on selected action.
  const getActiveTabContent = () => {
    switch (activeTab?.route) {
      case "swap":
        return {
          name: "Flat Swap Request",
          node: <Swap modelCloseHandler={modelCloseHandler} />,
        };

      case "cancel":
        return {
          name: "Flat Cancellation Request",
          node: <FlatCancel modelCloseHandler={modelCloseHandler} />,
        };

      case "My Requests":
        return {
          name: "My Requests",
          node: <MyRequests modelCloseHandler={modelCloseHandler} />,
        };

      default:
        return {
          name: "",
          node: null,
        };
    }
  };

  const actTabContent = getActiveTabContent();

  if (loading) {
    return (
      <Box w="full" h="full">
        <PageLoader />
      </Box>
    );
  }

  if (error) {
    return <ErrorPage title="Error Occurred While Fetching Details" />;
  }

  if (!bookingDetail) {
    return null;
  }

  return (
    <Flex
      direction={{ base: "column", lg: "row" }}
      h="full"
      w="full"
      gap={2}
      p={2}
      overflow="auto"
    >
      <Box flex="1">
        <InfoBook
          bookingDetail={bookingDetail}
          tabChangeHandler={tabChangeHandler}
        />
      </Box>

      {/* Parent-controlled modal */}
      <DialogRoot
        open={!!activeTab}
        onOpenChange={(event) => {
          if (!event.open) {
            modelCloseHandler();
          }
        }}
        placement="center"
        size="md"
      >
        {activeTab && (
          <DialogContent
            borderRadius="lg"
            m={{ base: 2, sm: 0 }}
            className="crmApp"
            _dark={{ bgColor: "black" }}
          >
            <DialogHeader
              p={2}
              pb={0}
              display="flex"
              justifyContent="space-between"
            >
              <DialogTitle px={2} py={2} fontWeight="600">
                {actTabContent.name}
              </DialogTitle>

              <HStack>
                <IconButton
                  size="sm"
                  borderRadius="md"
                  variant="outline"
                  onClick={modelCloseHandler}
                  aria-label="Close dialog"
                >
                  <IoClose />
                </IconButton>
              </HStack>
            </DialogHeader>

            <DialogBody h="full" p={{ base: 4, sm: 2 }}>
              {actTabContent.node}
            </DialogBody>
          </DialogContent>
        )}
      </DialogRoot>
    </Flex>
  );
};

export default DetailsMain;
