import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-material.css";
import { Box, Spinner } from "@chakra-ui/react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { LuTicketX } from "react-icons/lu";
import { BsDatabaseX } from "react-icons/bs";
import type {
  ColDef,
  RowClickedEvent,
  RowSelectionOptions,
} from "ag-grid-community";
import { AgGridReact } from "ag-grid-react";

import { EmptyState } from "@/components/ui/empty-state";
import { useColorModeValue } from "@/components/ui/color-mode";
import { useBookingData } from "@/hooks/BookingDataProvider";
import useFetchingStateHook from "@/hooks/useFetchingStateHook";
import ErrorPage from "@/lib/errorBoundary/ErrorPage";
import { showErrorToast } from "@/utils/HelperFunctions";
import { CustomerPortalService } from "@/services/allservices.service";
import type { CustomerTicketListItem } from "@/types/alltypes.types";

import TicketsHeader from "./comps/TicketsHeader";
import { TicketsAGCollection } from "./comps/TicketsAgCollection";
import PreviewTicketModal from "./comps/PreviewTicketModal";

export type TicketType = CustomerTicketListItem;

const TicketsPage = () => {
  const { selectedBookingId } = useBookingData();
  const { error, loading, setError, setLoading } = useFetchingStateHook();

  const AgTheme = useColorModeValue(
    "ag-theme-material",
    "ag-theme-material-dark",
  );

  const [tickets, setTickets] = useState<TicketType[]>([]);
  const [selectedRow, setSelectedRow] = useState<TicketType | null>(null);
  const [modalOpen, setModalOpen] = useState<TicketType | null>(null);
  const [rowDefs, setRowDefs] = useState<TicketType[]>([]);

  const colDefs = useMemo<ColDef<TicketType>[]>(
    () => [
      TicketsAGCollection.ticketNo,
      TicketsAGCollection.subject,
      TicketsAGCollection.status,
      TicketsAGCollection.unitNumber,
      TicketsAGCollection.createdAt,
    ],
    [],
  );

  const getTicketsData = useCallback(async () => {
    if (!selectedBookingId) {
      setTickets([]);
      setRowDefs([]);
      return;
    }

    setLoading(true);
    setError(false);

    try {
      const response = await CustomerPortalService.getCustomerTickets({
        page: 1,
        pageSize: 100,
        // bookingId: selectedBookingId,
      });

      setTickets(response.data);
      setRowDefs(response.data);
      setSelectedRow(null);
    } catch (err) {
      showErrorToast(err);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [selectedBookingId, setError, setLoading]);

  useEffect(() => {
    void getTicketsData();
  }, [getTicketsData]);

  const defaultColDef = useMemo<ColDef>(
    () => ({
      filter: true,
      editable: false,
      sortable: true,
      resizable: true,
    }),
    [],
  );

  // const rowSelection = useMemo<RowSelectionOptions>(
  //   () => ({
  //     mode: "singleRow",
  //     enableClickSelection: true,
  //   }),
  //   [],
  // );

  const rowClickHandler = useCallback((event: RowClickedEvent<TicketType>) => {
    if (event.data) setModalOpen(event.data);
  }, []);

  const countData = useMemo(() => {
    const completedCount = tickets.filter((ticket) => {
      const status = ticket.status.toUpperCase();
      return ["COMPLETED", "CLOSED", "RESOLVED"].includes(status);
    }).length;

    return {
      completedCount,
      pendingCount: tickets.length - completedCount,
    };
  }, [tickets]);

  const searchHandler = useCallback(
    (searchInput: string) => {
      const value = searchInput.trim().toLowerCase();

      if (!value) {
        setRowDefs(tickets);
        return;
      }

      const filtered = tickets.filter(
        (ticket) =>
          ticket.subject.toLowerCase().includes(value) ||
          ticket.ticketNo.toLowerCase().includes(value),
      );

      setRowDefs(filtered);
    },
    [tickets],
  );

  if (error) {
    return (
      <ErrorPage
        ErrorIcon={<LuTicketX />}
        title="Error while fetching Tickets data"
      />
    );
  }

  return (
    <Box flex={1} display="flex" flexDirection="row">
      <Box
        width="full"
        height="100%"
        display="flex"
        flexDirection="column"
        gap={2}
        p={2}
        overflowY="auto"
      >
        <Box
          width="full"
          flex={1}
          display="flex"
          flexDirection="column"
          gap={2}
          alignItems="center"
        >
          <TicketsHeader
            searchHandler={searchHandler}
            setTicketsArr={setTickets}
            refreshBtnHandler={getTicketsData}
            countData={countData}
          />

          {loading ? (
            <Spinner />
          ) : rowDefs.length > 0 ? (
            <div className={`${AgTheme} tableContainer`}>
              <AgGridReact<TicketType>
                rowData={rowDefs}
                columnDefs={colDefs}
                defaultColDef={defaultColDef}
                // rowSelection={rowSelection}
                onRowClicked={rowClickHandler}
                pagination
                paginationPageSize={20}
              />
            </div>
          ) : (
            <EmptyState
              size="lg"
              title="No Tickets Found"
              textAlign="center"
              description="Looks like you haven’t raised any tickets yet. Click ‘Create Ticket’ to raise a ticket."
              icon={<BsDatabaseX />}
              color="gray.400"
            />
          )}
        </Box>
      </Box>

      {modalOpen && (
        <PreviewTicketModal
          data={modalOpen}
          onClose={() => setModalOpen(null)}
        />
      )}
    </Box>
  );
};

export default TicketsPage;