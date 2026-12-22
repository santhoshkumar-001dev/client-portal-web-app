import LogoImage from "@/components/local/LogoImage";
import { Avatar } from "@/components/ui/avatar";

import {
  Box,
  Container,
  Flex,
  HStack,
  Text,
  Stack,
  Span,
} from "@chakra-ui/react";

import {
  MenuContent,
  MenuItem,
  MenuRoot,
  MenuTrigger,
} from "@/components/ui/menu";

import { Tooltip } from "@/components/ui/tooltip";

import { useEffect, useId } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useBookingData } from "@/hooks/BookingDataProvider";
import { useAuthStore } from "@/store/useAuthStrore";

import { LuHouse, LuChevronDown } from "react-icons/lu";
import { TbBuildingSkyscraper } from "react-icons/tb";

import { ColorModeButton } from "@/components/ui/color-mode";
import NotificationMainComp from "@/components/local/Notification/NotificationMainComp";

const colorPalette = [
  "red",
  "blue",
  "green",
  "yellow",
  "purple",
  "orange",
  "teal",
  "pink",
];

const pickPalette = (name?: string) => {
  if (!name) return "blue";

  const index = name.charCodeAt(0) % colorPalette.length;
  return colorPalette[index];
};

const AppNavHeader = () => {
  const { bookings, selectedBookingId, setSelectedBookingId } =
    useBookingData();

  // Set the first booking as the default selection.
  useEffect(() => {
    if (!bookings.length) {
      setSelectedBookingId("");
      return;
    }

    const selectedBookingExists = bookings.some(
      (booking) => booking.bookingId === selectedBookingId,
    );

    if (!selectedBookingExists) {
      setSelectedBookingId(bookings[0].bookingId);
    }
  }, [bookings, selectedBookingId, setSelectedBookingId]);

  const selectedBooking =
    bookings.find((booking) => booking.bookingId === selectedBookingId) ??
    bookings[0];

  const projectName = selectedBooking?.project?.name ?? "N/A";
  const unitNumber = selectedBooking?.unit?.unitNumber ?? "N/A";

  return (
    <Box
      py={2}
      borderBottomWidth=".5px"
      pos="sticky"
      left={0}
      top={0}
      zIndex="sticky"
      px={{ base: 0, md: 10 }}
      w="full"
      bg="white"
      _dark={{ bg: "bg.muted" }}
    >
      <Container>
        <Flex justify="space-between" alignItems="center">
          <Box>
            <HStack gapX={6}>
              <Link to="/app/customer-portal">
                <LogoImage />
              </Link>
            </HStack>
          </Box>

          <Box>
            <HStack gap={6}>
              <HStack display={{ base: "none", md: "flex" }}>
                {bookings.length > 1 ? (
                  <MenuRoot
                    onSelect={({ value }) => {
                      setSelectedBookingId(value);
                    }}
                  >
                    <MenuTrigger cursor="pointer">
                      <HStack
                        gap={2}
                        fontSize="sm"
                        borderWidth="1px"
                        borderRadius="md"
                        px={3}
                        py={2}
                      >
                        <LuHouse />
                        <Text>
                          Unit:{" "}
                          <Span color="green.600" fontWeight="500">
                            {unitNumber}
                          </Span>
                        </Text>

                        <Text color="gray.400">|</Text>

                        <TbBuildingSkyscraper />
                        <Text>
                          Project:{" "}
                          <Span color="green.600" fontWeight="500">
                            {projectName}
                          </Span>
                        </Text>

                        <LuChevronDown />
                      </HStack>
                    </MenuTrigger>

                    <MenuContent minW="280px">
                      {bookings.map((booking) => (
                        <MenuItem
                          key={booking.bookingId}
                          value={booking.bookingId}
                        >
                          <Stack gap={0}>
                            <Text fontWeight="500">
                              {booking.unit?.unitNumber ?? "N/A"}
                            </Text>
                            <Text fontSize="xs" color="gray.500">
                              {booking.project?.name ?? "N/A"}
                            </Text>
                          </Stack>
                        </MenuItem>
                      ))}
                    </MenuContent>
                  </MenuRoot>
                ) : (
                  <HStack gap={1} fontSize={{ base: "xs", md: "sm" }}>
                    <LuHouse />
                    Unit:
                    <Span color="green.600" fontWeight="500">
                      {unitNumber}
                    </Span>
                    <Text mx={2}>|</Text>
                    <TbBuildingSkyscraper />
                    Project:
                    <Span color="green.600" fontWeight="500">
                      {projectName}
                    </Span>
                  </HStack>
                )}
              </HStack>

              <HStack gap={1}>
                <ColorModeButton />
                <NotificationMainComp />
              </HStack>

              <UserNavProfile />
            </HStack>
          </Box>
        </Flex>
      </Container>
    </Box>
  );
};

const UserNavProfile = () => {
  const id = useId();
  const navigate = useNavigate();

  const customer = useAuthStore((state) => state.customer);
  const logout = useAuthStore((state) => state.logout);

  const customerName = customer?.name ?? "Customer";

  const handleMenuSelect = ({ value }: { value: string }) => {
    if (value === "logout") {
      logout();
      navigate("/auth", { replace: true });
    }
  };

  return (
    <MenuRoot onSelect={handleMenuSelect}>
      <MenuTrigger cursor="pointer">
        <Tooltip
          openDelay={100}
          closeDelay={100}
          ids={{ trigger: id }}
          content={
            <Stack gap={0} justify="flex-start">
              <Text textAlign="start">{customerName}</Text>
            </Stack>
          }
        >
          <Avatar
            ids={{ root: id }}
            colorPalette={pickPalette(customerName)}
            name={customerName}
            src=""
          />
        </Tooltip>
      </MenuTrigger>

      <MenuContent>
        <MenuItem value="logout">Logout</MenuItem>
      </MenuContent>
    </MenuRoot>
  );
};

export default AppNavHeader;
