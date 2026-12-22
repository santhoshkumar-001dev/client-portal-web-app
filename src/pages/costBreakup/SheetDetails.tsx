import {
  Badge,
  Box,
  Grid,
  HStack,
  Image,
  Table,
  Text,
  VStack,
} from "@chakra-ui/react";

import unitSvg from "../../assets/svg/unit.svg";

import { useAuthStore } from "@/store/useAuthStrore";
import { formatIndianAmt } from "@/utils/HelperFunctions";

import type {
  CustomerCostSheetResponse,
} from "@/types/alltypes.types";

/* =========================================
   TYPES
========================================= */

type PagePropTypes = {
  costSheet: CustomerCostSheetResponse;
};

type DetailRow = {
  name: string;
  value: string;
};

/* =========================================
   HELPERS
========================================= */

const formatValue = (
  value: string | number | null | undefined,
): string => {
  if (value === null || value === undefined || value === "") {
    return "N/A";
  }

  return String(value);
};

const formatAmount = (
  amount: number | null | undefined,
): string => {
  if (amount === null || amount === undefined) {
    return "N/A";
  }

  return `₹ ${formatIndianAmt(amount)}`;
};

const formatDate = (
  value: string | null | undefined,
): string => {
  if (!value) return "N/A";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

/* =========================================
   MAIN COMPONENT
========================================= */

const SheetDetails = ({ costSheet }: PagePropTypes) => {
  const customer = useAuthStore((state) => state.customer);

  const flat = costSheet.flatDetails;
  const area = costSheet.areaDetails;
  const pricing = costSheet.pricing;

  /* =========================================
     FLAT DETAILS
  ========================================= */

  const flatDetails: DetailRow[] = [
    {
      name: "Project",
      value: formatValue(flat?.projectName),
    },
    {
      name: "Unit Number",
      value: formatValue(flat?.unitNumber),
    },
    {
      name: "Block",
      value: formatValue(flat?.block),
    },
    {
      name: "Floor",
      value: formatValue(flat?.floor),
    },
    {
      name: "Flat Type",
      value: formatValue(flat?.flatType),
    },
    {
      name: "Car Parking",
      value: formatValue(flat?.carParking),
    },
  ];

  /* =========================================
     AREA DETAILS
  ========================================= */

  const areaDetails: DetailRow[] = [
    {
      name: "RERA Carpet Area",
      value: formatValue(area?.carpetArea),
    },
    {
      name: "Balcony Area",
      value: formatValue(area?.balconyArea),
    },
    {
      name: "Common Area",
      value: formatValue(area?.commonArea),
    },
    {
      name: "Super Built-up Area",
      value: formatValue(area?.superBuiltUpArea),
    },
    {
      name: "UDS (Undivided Share of Land)",
      value: formatValue(area?.uds),
    },
  ];

  /* =========================================
     PRICING DETAILS
  ========================================= */

  const pricingDetails: DetailRow[] = [
    {
      name: "Original Sqft Price",
      value: formatAmount(pricing?.originalSqftPrice),
    },
    {
      name: "Discounted Sqft Price",
      value: formatAmount(pricing?.discountedSqftPrice),
    },
    {
      name: "Total Discount",
      value: formatAmount(pricing?.totalDiscount),
    },
  ];

  return (
    <Box
      w="full"
      p={{ base: 0, sm: 6 }}
      overflow="auto"
    >
      {/* =====================================
          CUSTOMER HEADER
      ===================================== */}

      <HStack
        justify="space-between"
        gap={4}
        p={{ base: 2, sm: 2 }}
      >
        <HStack gap={3}>
          <Image
            src={unitSvg}
            alt="Unit"
            w={{ base: 7, sm: 10 }}
          />

          <Box>
            <Text
              color="green.600"
              fontWeight="600"
              fontSize={{ base: "sm", sm: "lg" }}
            >
              {customer?.name ?? "Customer"}
            </Text>

            <Badge colorPalette="red">
              Unit No - {formatValue(flat?.unitNumber)}
            </Badge>
          </Box>
        </HStack>

        {costSheet.costSheetStatus && (
          <Badge colorPalette="green">
            {costSheet.costSheetStatus}
          </Badge>
        )}
      </HStack>

      {/* =====================================
          COST SHEET PREVIEW
      ===================================== */}

      <VStack align="start" w="full" gap={4}>
        <Text
          fontSize={{ base: "sm", md: "md" }}
          fontWeight="500"
          mt={3}
        >
          Cost Sheet Preview
        </Text>

        <Grid
          templateColumns={{
            base: "1fr",
            md: "repeat(2, minmax(0, 1fr))",
          }}
          gap={6}
          w="full"
          alignItems="start"
        >
          {/* =====================================
              LEFT COLUMN
          ===================================== */}

          <VStack gap={6} align="stretch">
            {/* FLAT DETAILS */}

            <DetailTable
              title="Flat Details"
              rows={flatDetails}
            />

            {/* AREA DETAILS */}

            <DetailTable
              title="Area Details"
              rows={areaDetails}
              areaUnit
            />

            {/* PRICING DETAILS */}

            <DetailTable
              title="Pricing Details"
              rows={pricingDetails}
            />
          </VStack>

          {/* =====================================
              RIGHT COLUMN - CHARGES
          ===================================== */}

          <VStack align="stretch" gap={4}>
            {costSheet.sections?.length ? (
              costSheet.sections.map((section, sectionIndex) => (
                <Box
                  key={`${section.title}-${sectionIndex}`}
                  w="full"
                >
                  <Table.Root
                    size="sm"
                    variant="outline"
                    showColumnBorder
                    borderRadius="sm"
                    fontSize={{ base: "xs", sm: "sm" }}
                  >
                    <Table.Header>
                      <Table.Row
                        bgColor="green.600"
                        color="white"
                      >
                        <Table.ColumnHeader
                          px={4}
                          color="white"
                          fontWeight="400"
                        >
                          {section.title}
                        </Table.ColumnHeader>

                        <Table.ColumnHeader
                          px={4}
                          color="white"
                          fontWeight="400"
                          textAlign="end"
                          whiteSpace="nowrap"
                        >
                          Amount (Rs.)
                        </Table.ColumnHeader>
                      </Table.Row>
                    </Table.Header>

                    <Table.Body>
                      {section.rows?.map((row, rowIndex) => (
                        <Table.Row
                          key={`${row.key}-${rowIndex}`}
                        >
                          <Table.Cell
                            px={4}
                            py={2}
                          >
                            <Text
                              fontWeight={
                                row.includeInTotal &&
                                row.isTaxComponent
                                  ? "500"
                                  : "400"
                              }
                            >
                              {row.particulars}
                            </Text>
                          </Table.Cell>

                          <Table.Cell
                            px={4}
                            py={2}
                            textAlign="end"
                            whiteSpace="nowrap"
                          >
                            <Text>
                              {formatAmount(row.amount)}
                            </Text>
                          </Table.Cell>
                        </Table.Row>
                      ))}

                      <Table.Row bg="bg.subtle">
                        <Table.Cell px={4} fontWeight="600">
                          Section Total
                        </Table.Cell>

                        <Table.Cell
                          px={4}
                          textAlign="end"
                          fontWeight="600"
                          whiteSpace="nowrap"
                        >
                          {formatAmount(section.sectionTotal)}
                        </Table.Cell>
                      </Table.Row>
                    </Table.Body>
                  </Table.Root>
                </Box>
              ))
            ) : (
              <Text
                fontSize="sm"
                color="fg.muted"
                textAlign="center"
                py={5}
              >
                No charge details available.
              </Text>
            )}

            {/* TOTAL COST */}

            <Box
              w="full"
              borderWidth="1px"
              borderColor="green.600"
              borderRadius="md"
              p={4}
            >
              <HStack justify="space-between" gap={3}>
                <Text fontWeight="600">
                  Total Cost
                </Text>

                <Text
                  color="green.600"
                  fontWeight="700"
                  fontSize={{ base: "md", sm: "lg" }}
                  textAlign="end"
                >
                  {formatAmount(costSheet.totalCost)}
                </Text>
              </HStack>
            </Box>

            {/* BOOKING STATUS */}

            <DetailTable
              title="Booking Information"
              rows={[
                {
                  name: "Booking Status",
                  value: formatValue(costSheet.bookingStatus),
                },
                {
                  name: "Cost Sheet Status",
                  value: formatValue(costSheet.costSheetStatus),
                },
                {
                  name: "Generated On",
                  value: formatDate(costSheet.generatedOn),
                },
              ]}
            />
          </VStack>
        </Grid>
      </VStack>
    </Box>
  );
};

/* =========================================
   REUSABLE DETAIL TABLE
========================================= */

type DetailTableProps = {
  title: string;
  rows: DetailRow[];
  areaUnit?: boolean;
};

const DetailTable = ({
  title,
  rows,
  areaUnit = false,
}: DetailTableProps) => {
  return (
    <Table.Root
      size="sm"
      fontSize={{ base: "xs", sm: "sm" }}
      variant="outline"
      showColumnBorder
      borderRadius="sm"
    >
      <Table.Header>
        <Table.Row bgColor="green.600">
          <Table.ColumnHeader
            px={4}
            fontWeight="400"
            color="white"
          >
            {title}
          </Table.ColumnHeader>

          <Table.ColumnHeader
            px={4}
            fontWeight="400"
            color="white"
          >
            {areaUnit ? "Area (Sq Ft)" : "Details"}
          </Table.ColumnHeader>
        </Table.Row>
      </Table.Header>

      <Table.Body>
        {rows.map((item, index) => (
          <Table.Row key={`${item.name}-${index}`}>
            <Table.Cell px={4} py={2}>
              {item.name}
            </Table.Cell>

            <Table.Cell
              px={4}
              py={2}
              textAlign={{
                base: "end",
                sm: "start",
              }}
              wordBreak="break-word"
            >
              {item.value}
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  );
};

export default SheetDetails;