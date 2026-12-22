import {
  Box,
  Flex,
  Text,
  Image,
  VStack,
  HStack,
  Grid,
  Badge,
  Span,
} from "@chakra-ui/react";

import { Button } from "@/components/ui/button";

import {
  MenuContent,
  MenuItem,
  MenuRoot,
  MenuTrigger,
} from "@/components/ui/menu";

import { LuServer } from "react-icons/lu";

import unitSvg from "../../assets/svg/unit.svg";
import mailSvg from "../../assets/svg/mail.svg";
import phoneSvg from "../../assets/svg/phone.svg";

import { detailsActionTab } from "@/utils/helperData";
import { formatIndianAmt } from "@/utils/HelperFunctions";

import type { DetailsActionsTab } from "@/utils/crmTypes";
import type { CustomerBookingDetailResponse } from "@/types/alltypes.types";

// ============================================
// Helpers
// ============================================

const formatLabel = (value: string): string => {
  return value
    .replace(/([A-Z])/g, " $1")
    .replace(/[_-]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^./, (char) => char.toUpperCase());
};

const formatDate = (value: string | null | undefined): string => {
  if (!value) return "N/A";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatValue = (value: unknown): string => {
  if (value === null || value === undefined || value === "") {
    return "N/A";
  }

  if (typeof value === "boolean") {
    return value ? "Yes" : "No";
  }

  if (Array.isArray(value)) {
    return value.length
      ? value.map((item) => formatValue(item)).join(", ")
      : "N/A";
  }

  if (typeof value === "object") {
    return Object.entries(value as Record<string, unknown>)
      .map(([key, item]) => `${formatLabel(key)}: ${formatValue(item)}`)
      .join(", ");
  }

  return String(value);
};

const formatAmount = (value: number | null | undefined): string | number => {
  if (value === null || value === undefined) return "N/A";

  return formatIndianAmt(value);
};

// Convert nested API objects into displayable rows.
const getDetailRows = (
  data: Record<string, unknown>,
): { label: string; value: string }[] => {
  return Object.entries(data).map(([key, value]) => ({
    label: formatLabel(key),
    value: formatValue(value),
  }));
};

// ============================================
// Reusable Detail Section
// ============================================

type DetailSectionProps = {
  title: string;
  data: Record<string, unknown>;
};

const DetailSection = ({ title, data }: DetailSectionProps) => {
  const rows = getDetailRows(data);

  if (!rows.length) return null;

  return (
    <Box mb={5} w="full">
      <Text
        fontWeight="600"
        color="green.600"
        fontSize={{ base: "sm", sm: "md" }}
        pb={4}
      >
        {title}
      </Text>

      <Grid templateColumns={{ base: "1fr", xl: "repeat(2, 1fr)" }} gap={4}>
        {rows.map((item, index) => (
          <Flex
            key={item.label}
            justify="space-between"
            align="start"
            fontSize="sm"
            paddingEnd="1em"
            borderRightWidth={{
              xl: index % 2 === 0 ? "2px" : "0",
            }}
            borderColor="yellow.300"
            gap={3}
          >
            <Text color="gray.600" _dark={{ color: "gray.400" }}>
              {item.label}
            </Text>

            <Text
              fontWeight="400"
              color="gray.800"
              _dark={{ color: "gray.300" }}
              textAlign="end"
              overflowWrap="anywhere"
            >
              {item.value}
            </Text>
          </Flex>
        ))}
      </Grid>
    </Box>
  );
};

// ============================================
// Info Book Component
// ============================================

type InfoBookProps = {
  bookingDetail: CustomerBookingDetailResponse;
  tabChangeHandler: (tab: DetailsActionsTab) => void;
};

const InfoBook = ({ bookingDetail, tabChangeHandler }: InfoBookProps) => {
  const {
    bookingId,
    status,
    customerName,
    email,
    phone,
    verifiedEmail,
    verifiedPhone,
    project,
    unit,
    unitNumber,
    flatType,
    sqft,
    bookedDate,
    originalSqftPrice,
    discountedSqftPrice,
    totalDiscount,
    reference,
    leadSource,
    leadSubSource,
    paymentMode,
    paymentModeLabel,
    paymentScheme,
    payment,
    contact,
    actions,
  } = bookingDetail;

  // Show only actions allowed by the API.
  const actionTabs: DetailsActionsTab[] = detailsActionTab.filter((tab) => {
    if (tab.route === "My Requests") return true;
    if (tab.route === "swap") return actions?.canRequestSwap;
    if (tab.route === "cancel") return actions?.canRequestCancel;

    return false;
  });

  // ============================================
  // Booking Details
  // ============================================

  const bookingDetails: Record<string, unknown> = {
    "Booking ID": bookingId,
    "Booking Date": formatDate(bookedDate),
    "Booking Status": status,
    "Project Name": project?.name ?? "N/A",
    "Lead Source": leadSource,
    "Lead Sub Source": leadSubSource,
    "Payment Mode": paymentModeLabel ?? paymentMode,
    "Payment Scheme": paymentScheme,
  };

  // ============================================
  // Customer Details
  // ============================================

  const customerDetails: Record<string, unknown> = {
    "Customer Name": customerName,
    Email: email,
    Phone: phone,
    "Verified Email": verifiedEmail,
    "Verified Phone": verifiedPhone,
  };

  // ============================================
  // Unit Details
  // ============================================

  const unitDetails: Record<string, unknown> = {
    "Unit Number": unitNumber ?? unit?.unitNumber,
    "Flat Type": flatType,
    "BHK Type": unit?.bhkType,
    "Block / Tower": unit?.blockTower,
    Wing: unit?.wing,
    "Floor Number": unit?.floorNumber,
    "Carpet Area": unit?.carpetArea ? `${unit.carpetArea} Sq.ft` : null,
    "Balcony Area": unit?.balconyArea ? `${unit.balconyArea} Sq.ft` : null,
    "Common Area": unit?.commonArea ? `${unit.commonArea} Sq.ft` : null,
    "Super Built-up Area": unit?.superBuiltUpArea
      ? `${unit.superBuiltUpArea} Sq.ft`
      : null,
    "Undivided Share (UDS)": unit?.uds,
    "Construction Stage": unit?.constructionStage,
    "Car Parking Count": unit?.carParkCount,
    "Bike Parking Count": unit?.bikeParkCount,
    "Total Sq.Ft": sqft,
  };

  // ============================================
  // Pricing Details
  // ============================================

  const pricingDetails: Record<string | number, unknown> = {
    "Original Sq.Ft Price": formatAmount(originalSqftPrice),
    "Discounted Sq.Ft Price": formatAmount(discountedSqftPrice),
    "Total Discount": formatAmount(totalDiscount),
  };

  // ============================================
  // Payment Details
  // ============================================

  const paymentDetails: Record<string, unknown> = {
    "Payment Mode": paymentModeLabel ?? paymentMode,
    "Payment Scheme": paymentScheme,
    "Paid Percentage":
      payment?.paidPercent != null ? `${payment.paidPercent}%` : "N/A",
  };

  // Display additional payment summary properties returned by API.
  if (payment) {
    Object.entries(payment).forEach(([key, value]) => {
      if (key !== "paidPercent") {
        paymentDetails[formatLabel(key)] = value;
      }
    });
  }

  // ============================================
  // Reference Details
  // ============================================

  const referenceDetails: Record<string, unknown> = reference
    ? { ...reference }
    : {};

  // ============================================
  // Contact Details
  // ============================================

  const contactDetails: Record<string, unknown> = contact ? { ...contact } : {};

  return (
    <Flex
      flexDirection="column"
      h="full"
      w="full"
      gap={2}
      p={{ base: 0, sm: 6 }}
    >
      {/* ========================================
          Customer Header
      ======================================== */}

      <Flex
        justify="space-between"
        align={{ base: "start", sm: "center" }}
        mb={4}
        w="full"
        gap={3}
        flexWrap="wrap"
      >
        <VStack align="start" gap={3} flex="1">
          <Flex
            flexDirection={{ base: "column", sm: "row" }}
            align={{ base: "start", sm: "center" }}
            gap={3}
          >
            <Text
              fontSize={{ base: "md", sm: "lg" }}
              fontWeight="600"
              color="green.600"
            >
              {customerName}
            </Text>

            {status && (
              <Badge colorPalette="green" textTransform="capitalize">
                {status.replace(/_/g, " ").toLowerCase()}
              </Badge>
            )}
          </Flex>

          <HStack align="start">
            <Image src={unitSvg} alt="Unit" w="4" />

            <Text
              fontSize={{ base: "xs", sm: "sm" }}
              color="gray.600"
              _dark={{ color: "gray.300" }}
              textWrap="pretty"
            >
              <Span fontWeight="500">Unit Number:</Span>{" "}
              {unitNumber ?? unit?.unitNumber ?? "N/A"}
            </Text>
          </HStack>

          <HStack align="start">
            <Image src={mailSvg} alt="Email" w="4" />

            <Text
              fontSize={{ base: "xs", sm: "sm" }}
              color="gray.600"
              _dark={{ color: "gray.300" }}
              textWrap="pretty"
            >
              <Span fontWeight="500">Email ID:</Span> {email ?? "N/A"}
            </Text>
          </HStack>

          <HStack align="start">
            <Image src={phoneSvg} alt="Phone" w="4" />

            <Text
              fontSize={{ base: "xs", sm: "sm" }}
              color="gray.600"
              _dark={{ color: "gray.300" }}
              textWrap="pretty"
            >
              <Span fontWeight="500">Phone Number:</Span> {phone ?? "N/A"}
            </Text>
          </HStack>
        </VStack>

        {/* ========================================
            Manage Flat Actions
        ======================================== */}

        {actionTabs.length > 0 && (
          <MenuRoot positioning={{ placement: "bottom-end" }}>
            <MenuTrigger asChild>
              <Button
                variant="solid"
                borderRadius="sm"
                alignSelf="start"
                size="xs"
                outline="none"
              >
                <LuServer />
                Manage Flat
              </Button>
            </MenuTrigger>

            <MenuContent minW="10rem" borderRadius="md" className="crmApp">
              {actionTabs.map((tab) => (
                <MenuItem
                  key={tab.route}
                  value={tab.route}
                  p={2}
                  cursor="pointer"
                  onClick={() => {
                    tabChangeHandler(tab);
                  }}
                >
                  <HStack align="center" gap={2}>
                    {tab.icon}
                    {tab.name}
                  </HStack>
                </MenuItem>
              ))}
            </MenuContent>
          </MenuRoot>
        )}
      </Flex>

      {/* ========================================
          Customer Details
      ======================================== */}

      <DetailSection title="Customer Details" data={customerDetails} />

      {/* ========================================
          Booking Details
      ======================================== */}

      <DetailSection title="Booking Details" data={bookingDetails} />

      {/* ========================================
          Unit Details
      ======================================== */}

      <DetailSection title="Unit Details" data={unitDetails} />

      {/* ========================================
          Pricing Details
      ======================================== */}

      <DetailSection title="Pricing Details" data={pricingDetails} />

      {/* ========================================
          Payment Details
      ======================================== */}

      <DetailSection title="Payment Details" data={paymentDetails} />

      {/* ========================================
          Reference Details
      ======================================== */}

      {Object.keys(referenceDetails).length > 0 && (
        <DetailSection title="Reference Details" data={referenceDetails} />
      )}

      {/* ========================================
          Contact Details
      ======================================== */}

      {Object.keys(contactDetails).length > 0 && (
        <DetailSection
          title="Additional Contact Details"
          data={contactDetails}
        />
      )}
    </Flex>
  );
};

export default InfoBook;
