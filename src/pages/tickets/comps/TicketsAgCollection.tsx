
import { Badge, Text, VStack } from "@chakra-ui/react";
import type {
  ColDef,
  ICellRendererParams,
} from "ag-grid-community";

import type { TicketType } from "../TicketsPage";

const getStatusColor = (status: string) => {
  const normalized = status.toUpperCase();

  if (["COMPLETED", "CLOSED", "RESOLVED"].includes(normalized)) {
    return "green";
  }

  if (["REJECTED", "CANCELLED"].includes(normalized)) {
    return "red";
  }

  if (["IN_PROGRESS", "IN-PROGRESS"].includes(normalized)) {
    return "blue";
  }

  return "orange";
};

export const TicketsAGCollection: Record<string, ColDef<TicketType>> = {
  ticketNo: {
    field: "ticketNo",
    headerName: "Ticket ID",
    width: 140,
    cellRenderer: ({ value }: ICellRendererParams<TicketType>) =>
      value || "-",
  },

  subject: {
    field: "subject",
    headerName: "Subject",
    minWidth: 300,
    flex: 1,
    autoHeight: true,
    cellRenderer: ({ value }: ICellRendererParams<TicketType>) =>
      value ? (
        <VStack alignItems="flex-start" gap={2} mb={1} py={2}>
          <Text fontSize={14} lineHeight={1.3} fontWeight={500}>
            {value}
          </Text>
        </VStack>
      ) : (
        "-"
      ),
  },

  status: {
    field: "status",
    headerName: "Status",
    width: 150,
    cellRenderer: ({ value }: ICellRendererParams<TicketType>) =>
      value ? (
        <Badge colorPalette={getStatusColor(String(value))}>
          {String(value).replaceAll("_", " ")}
        </Badge>
      ) : (
        "-"
      ),
  },

  unitNumber: {
    field: "unitNumber",
    headerName: "Unit No",
    width: 120,
    cellRenderer: ({ value }: ICellRendererParams<TicketType>) =>
      value || "-",
  },

  createdAt: {
    field: "createdAt",
    headerName: "Created At",
    width: 160,
    filter: "agDateColumnFilter",
    valueFormatter: ({ value }: { value: string | null | undefined }) =>
      value ? new Date(value).toLocaleDateString() : "-",
  },
};
