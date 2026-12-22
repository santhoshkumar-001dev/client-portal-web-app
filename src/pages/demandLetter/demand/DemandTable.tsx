
import {
  Box,
  FormatNumber,
  LocaleProvider,
  Table,
} from "@chakra-ui/react";
import { Button } from "@/components/ui/button";
import { BsDatabaseX } from "react-icons/bs";
import { EmptyState } from "@/components/ui/empty-state";

import type { CustomerDemandItem } from "@/types/alltypes.types";

interface DemandTableProps {
  demands: CustomerDemandItem[];
  fileBtnHandler: (item: CustomerDemandItem) => void;
}

const formatDate = (value?: string | null) => {
  if (!value) return "NA";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "NA";

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatAmount = (value: number | null | undefined) => {
  if (value === null || value === undefined) return "—";

  return (
    <LocaleProvider locale="en-IN">
      <FormatNumber
        style="currency"
        currency="INR"
        value={value}
      />
    </LocaleProvider>
  );
};

const DemandTable = ({
  demands,
  fileBtnHandler,
}: DemandTableProps) => {
  return (
    <Box
      w="full"
      h="full"
      overflowX="auto"
      overflowY="auto"
      p={2}
    >
      {!demands.length ? (
        <EmptyState
          title="Demand Data Not Found!"
          size="lg"
          icon={<BsDatabaseX />}
        />
      ) : (
        <Table.Root
          size="sm"
          w="full"
          variant="outline"
          rounded="lg"
          stickyHeader
        >
          <Table.Header>
            <Table.Row>
              <Table.ColumnHeader textWrap="nowrap" px={4}>
                Demand No.
              </Table.ColumnHeader>

              <Table.ColumnHeader textWrap="nowrap" px={4}>
                Demand %
              </Table.ColumnHeader>

              <Table.ColumnHeader textWrap="nowrap" px={4}>
                Demand Date
              </Table.ColumnHeader>

              <Table.ColumnHeader textWrap="nowrap" px={4}>
                Stage %
              </Table.ColumnHeader>

              <Table.ColumnHeader textWrap="nowrap" px={4}>
                Due Date
              </Table.ColumnHeader>

              <Table.ColumnHeader textWrap="nowrap" px={4}>
                Demand Amount
              </Table.ColumnHeader>

              <Table.ColumnHeader textWrap="nowrap" px={4}>
                Paid Amount
              </Table.ColumnHeader>

              <Table.ColumnHeader textWrap="nowrap" px={4}>
                Balance Amount
              </Table.ColumnHeader>

              <Table.ColumnHeader textWrap="nowrap" px={4}>
                Status
              </Table.ColumnHeader>

              <Table.ColumnHeader textWrap="nowrap" px={4}>
                File
              </Table.ColumnHeader>
            </Table.Row>
          </Table.Header>

          <Table.Body>
            {demands.map((item) => (
              <Table.Row key={item.id}>
                <Table.Cell px={4} textWrap="nowrap">
                  {item.demandNo || "—"}
                </Table.Cell>

                <Table.Cell px={4} textWrap="nowrap">
                  {item.demandPercent ?? "—"}
                  {item.demandPercent !== null ? "%" : ""}
                </Table.Cell>

                <Table.Cell px={4} textWrap="nowrap">
                  {formatDate(item.demandDate)}
                </Table.Cell>

                <Table.Cell px={4} textWrap="nowrap">
                  {item.stagePercent ?? "—"}
                  {item.stagePercent !== null ? "%" : ""}
                </Table.Cell>

                <Table.Cell px={4} textWrap="nowrap">
                  {formatDate(item.dueDate)}
                </Table.Cell>

                <Table.Cell px={4} textWrap="nowrap">
                  {formatAmount(item.amount)}
                </Table.Cell>

                <Table.Cell px={4} textWrap="nowrap">
                  {formatAmount(item.paid)}
                </Table.Cell>

                <Table.Cell px={4} textWrap="nowrap">
                  {formatAmount(item.balance)}
                </Table.Cell>

                <Table.Cell px={4} textWrap="nowrap">
                  {item.status || "—"}
                </Table.Cell>

                <Table.Cell px={4} textWrap="nowrap">
                  <Button
                    size="xs"
                    px={4}
                    colorPalette="yellow"
                    disabled={!item.files?.some((file) => file.url)}
                    onClick={() => fileBtnHandler(item)}
                  >
                    File
                    {item.files?.length ? ` (${item.files.length})` : ""}
                  </Button>
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Root>
      )}
    </Box>
  );
};

export default DemandTable;
