import { Box, Button, HStack, VStack } from "@chakra-ui/react";
import { IoMdPersonAdd } from "react-icons/io";
import { useCallback, useEffect, useState } from "react";
import { FaUsersSlash } from "react-icons/fa6";
import { BiSolidMessageError } from "react-icons/bi";

import ReferenceTable from "./ReferenceTable";
import ReferenceModal from "./ReferenceModal";

import { useBookingData } from "@/hooks/BookingDataProvider";
import { CustomerPortalService } from "@/services/allservices.service";
import type { CustomerReferral } from "@/types/alltypes.types";

import { EmptyState } from "@/components/ui/empty-state";
import useFetchingStateHook from "@/hooks/useFetchingStateHook";
import { PageLoader } from "@/components/PageLoader";
import ErrorPage from "@/lib/errorBoundary/ErrorPage";

const ReferenceMain = () => {
  const { selectedBookingId } = useBookingData();

  const { loading, setLoading, error, setError } = useFetchingStateHook();

  const [open, setOpen] = useState(false);
  const [data, setData] = useState<CustomerReferral[]>([]);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(false);

    try {
      const response = await CustomerPortalService.getCustomerReferrals();
      setData(response);
    } catch (err) {
      console.error("Failed to fetch references:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [setLoading, setError]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  if (loading) {
    return (
      <Box w="full" h="full">
        <PageLoader />
      </Box>
    );
  }

  if (error) {
    return (
      <ErrorPage
        ErrorIcon={<BiSolidMessageError />}
        title="Error While Fetching Reference Data!"
      />
    );
  }

  return (
    <VStack w="full" h="full" align="stretch" gap={4}>
      <HStack justify="end" w="full">
        <Button
          variant="surface"
          onClick={() => setOpen(true)}
          size="sm"
          disabled={!selectedBookingId}
        >
          <IoMdPersonAdd />
          Add Reference
        </Button>
      </HStack>

      {data.length > 0 ? (
        <ReferenceTable data={data} />
      ) : (
        <EmptyState
          size="lg"
          icon={<FaUsersSlash />}
          title="No references yet."
        />
      )}

      {open && (
        <ReferenceModal
          open={open}
          setOpen={setOpen}
          refresh={fetchData}
        />
      )}
    </VStack>
  );
};

export default ReferenceMain;
