import { useState } from "react";
import {
  Avatar,
  Box,
  HStack,
  Image,
  Stack,
  Table,
  Text,
  VStack,
} from "@chakra-ui/react";
import {
  BsPatchCheckFill,
} from "react-icons/bs";
import {
  IoChevronBackOutline,
  IoChevronForward,
} from "react-icons/io5";

import { Button } from "@/components/ui/button";
import maleUser from "../../assets/svg/male.svg";

import type {
  CustomerBookingFormApplicant,
} from "@/types/alltypes.types";

/* =========================================
   TYPES
========================================= */

type ViewBookingFormType = {
  applicants: CustomerBookingFormApplicant[];
  customerName: string;
  customerEmail: string;
  unitNumber: string;
};

type BookingFormRow = {
  name: string;
  value: string;
};

/* =========================================
   HELPERS
========================================= */

const formatLabel = (value: string): string => {
  return value
    .replace(/^__/, "")
    .replace(/[_-]/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

const formatValue = (value: unknown): string => {
  if (value === null || value === undefined || value === "") {
    return "N/A";
  }

  if (typeof value === "boolean") {
    return value ? "Yes" : "No";
  }

  if (typeof value === "string" || typeof value === "number") {
    return String(value);
  }

  if (Array.isArray(value)) {
    if (!value.length) return "N/A";

    return value
      .map((item) => formatValue(item))
      .join(", ");
  }

  if (typeof value === "object") {
    const entries = Object.entries(
      value as Record<string, unknown>,
    );

    if (!entries.length) return "N/A";

    return entries
      .map(
        ([key, item]) =>
          `${formatLabel(key)}: ${formatValue(item)}`,
      )
      .join(" | ");
  }

  return String(value);
};

const getApplicantRows = (
  data: unknown,
): BookingFormRow[] => {
  if (!data || typeof data !== "object") {
    return [
      {
        name: "Details",
        value: formatValue(data),
      },
    ];
  }

  if (Array.isArray(data)) {
    return data.map((item, index) => ({
      name: `Detail ${index + 1}`,
      value: formatValue(item),
    }));
  }

  return Object.entries(
    data as Record<string, unknown>,
  ).map(([key, value]) => ({
    name: formatLabel(key),
    value: formatValue(value),
  }));
};

const getApplicantTitle = (
  applicant: CustomerBookingFormApplicant,
  index: number,
): string => {
  const role = applicant.role?.trim();

  if (!role) {
    return index === 0
      ? "Applicant Details"
      : `Co-Applicant ${index}`;
  }

  return role
    .replace(/[_-]/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

/* =========================================
   MAIN COMPONENT
========================================= */

export const ViewBookingFrom = ({
  applicants,
  customerName,
  customerEmail,
  unitNumber,
}: ViewBookingFormType) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentApplicant = applicants[currentIndex];

  const rows = currentApplicant
    ? getApplicantRows(currentApplicant.data)
    : [];

  const handlePrevious = () => {
    setCurrentIndex((previous) =>
      Math.max(0, previous - 1),
    );
  };

  const handleNext = () => {
    setCurrentIndex((previous) =>
      Math.min(applicants.length - 1, previous + 1),
    );
  };

  if (!applicants.length) {
    return null;
  }

  return (
    <VStack w="full" align="stretch" gap={5}>
      {/* Customer information */}

      <HStack
        p={{ base: 3, sm: 6 }}
        gap={4}
        align="center"
      >
        <Avatar.Root
          variant="subtle"
          bgColor="transparent"
          size="2xl"
        >
          <Avatar.Fallback>
            <Image
              src={maleUser}
              alt="Customer"
              w="4em"
            />
          </Avatar.Fallback>
        </Avatar.Root>

        <Stack gap={1} minW={0}>
          <HStack gap={2}>
            <Text
              fontWeight="500"
              fontSize="sm"
              truncate
            >
              {customerName}
            </Text>

            <BsPatchCheckFill color="blue" />
          </HStack>

          <Text
            fontSize={{ base: "xs", sm: "sm" }}
            color="gray.600"
            _dark={{ color: "gray.400" }}
            wordBreak="break-word"
          >
            {customerEmail || "N/A"}
          </Text>

          <Text
            fontSize="xs"
            fontWeight="500"
            color="red"
          >
            Unit No - {unitNumber || "N/A"}
          </Text>
        </Stack>
      </HStack>

      {/* Applicant details */}

      <Box
        w={{ base: "full", sm: "90%" }}
        mx="auto"
        className="crmApp"
      >
        <VStack
          className="sliderContainer"
          p={{ base: 0, sm: 2 }}
          overflow="hidden"
          gap={5}
        >
          {/* Navigation */}

          <HStack
            justify="space-between"
            w="full"
            px={{ base: 0, sm: 5 }}
          >
            <Button
              onClick={handlePrevious}
              size={{ base: "xs", sm: "sm" }}
              variant="outline"
              colorPalette="green"
              disabled={currentIndex === 0}
            >
              <IoChevronBackOutline />
              Previous
            </Button>

            <Text
              fontSize="xs"
              color="fg.muted"
              textAlign="center"
            >
              {currentIndex + 1} of {applicants.length}
            </Text>

            <Button
              onClick={handleNext}
              size={{ base: "xs", sm: "sm" }}
              variant="outline"
              colorPalette="green"
              disabled={currentIndex === applicants.length - 1}
            >
              Next
              <IoChevronForward />
            </Button>
          </HStack>

          {/* Current applicant */}

          <VStack w="full" gap={4}>
            <Text
              color="green.600"
              fontWeight="600"
              fontSize={{ base: "sm", sm: "md" }}
              textAlign="center"
            >
              {getApplicantTitle(
                currentApplicant,
                currentIndex,
              )}
            </Text>

            <Box
              w={{
                base: "100%",
                sm: "90%",
                md: "80%",
                lg: "70%",
              }}
              shadow="sm"
              fontSize="sm"
              borderRadius="md"
              py={4}
              overflow="hidden"
            >
              {rows.length ? (
                <Table.Root
                  size="sm"
                  variant="line"
                  borderRadius="md"
                  w="full"
                  fontSize={{ base: "xs", sm: "sm" }}
                  unstyled
                >
                  <Table.Body>
                    {rows.map((item, index) => (
                      <Table.Row
                        key={`${currentIndex}-${item.name}-${index}`}
                        textWrap="pretty"
                      >
                        <Table.Cell
                          px={{ base: 3, sm: 8 }}
                          py={2}
                          w={{ base: "40%", sm: "45%" }}
                          verticalAlign="top"
                          _dark={{ color: "gray.400" }}
                        >
                          <Text fontWeight={600}>
                            {item.name}
                          </Text>
                        </Table.Cell>

                        <Table.Cell
                          px={{ base: 3, sm: 8 }}
                          py={2}
                          textAlign={{
                            base: "end",
                            sm: "start",
                          }}
                          wordBreak="break-word"
                          _dark={{ color: "gray.300" }}
                        >
                          {item.value}
                        </Table.Cell>
                      </Table.Row>
                    ))}
                  </Table.Body>
                </Table.Root>
              ) : (
                <Text
                  textAlign="center"
                  color="fg.muted"
                  fontSize="sm"
                  py={6}
                >
                  No details available for this applicant.
                </Text>
              )}
            </Box>
          </VStack>
        </VStack>
      </Box>
    </VStack>
  );
};