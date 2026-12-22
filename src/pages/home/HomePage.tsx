import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuthStore } from "@/store/useAuthStrore";

import BannerFull from "./BannerFull";

import { useColorModeValue } from "@/components/ui/color-mode";
import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  HStack,
  Span,
  Grid,
  Icon,
  Float,
} from "@chakra-ui/react";

import { RiInformation2Line } from "react-icons/ri";
import { LuCalendarClock } from "react-icons/lu";
import { GrDocumentStore, GrObjectGroup } from "react-icons/gr";
import { IoDocumentsOutline, IoTicketOutline } from "react-icons/io5";
import { VscReferences } from "react-icons/vsc";
import { FaRegNewspaper } from "react-icons/fa6";
import {
  HiOutlineClipboardDocumentList,
  HiOutlineDocumentCurrencyRupee,
} from "react-icons/hi2";

import type { CustomerAppTabsType } from "@/types/alltypes.types";

const MotionHeading = motion.create(Heading);
const MotionText = motion.create(Text);

const HomePage = () => {
  const textColor = useColorModeValue("black", "gray.100");

  // Authenticated customer information
  const customer = useAuthStore((state) => state.customer);


  // Customer name from booking, fallback to authenticated customer

  const clientName =
    customer?.name ??
    "Customer";

  const name = `${clientName}` || "";

  return (
    <Box
      flex={1}
      w="full"
      position="relative"
      display="flex"
      flexDir="column"
    >
      <Container
        flex={1}
        display="flex"
        position="relative"
        zIndex={2}
        minH="svh"
        flexDirection="column"
        gap={3}
      >
        {/* Welcome heading */}
        <VStack
          justify="center"
          align="start"
          gap={4}
          h="full"
          color={textColor}
          flex={1}
          my={4}
        >
          <HStack gap={4}>
            <Box>
              <MotionHeading
                fontSize={{ base: "2xl", md: "3xl" }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                Welcome,{" "}
                <Span color="green.500" fontWeight="600">
                  {name}!
                </Span>
              </MotionHeading>
            </Box>
          </HStack>

          <MotionText
            fontSize="sm"
            maxW="2xl"
            fontWeight={500}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            color="gray.500"
          >
            We're glad to have you back. Here you can track your unit details,
            payment status, documents, and more.
          </MotionText>
        </VStack>

        {/* Banners */}
        <BannerFull />

        {/* Navigation cards */}
        <Grid
          templateColumns={{
            base: "repeat(2, 1fr)",
            md: "repeat(2, 1fr)",
            lg: "repeat(3, 1fr)",
          }}
          gap={{ base: 3, md: 6 }}
          mt={3}
          paddingBottom={5}
        >
          {customerAppTabs
            .filter((item) => item.isActive)
            .map((item) => (
              <CardComp item={item} key={item.route} />
            ))}
        </Grid>

        {/* Footer */}
        <HStack w="full" textAlign="center" py={3}>
          <Text w="full" fontWeight={500}>
            {`© 1999-${new Date().getFullYear()} – All Rights Reserved – Sidharth Housing.`}
          </Text>
        </HStack>
      </Container>
    </Box>
  );
};

export default HomePage;

// ============================================
// Navigation Card Component
// ============================================

type CardPropTypes = {
  item: CustomerAppTabsType;
};

const CardComp = ({ item }: CardPropTypes) => {
  const { name, icon, route } = item;

  const navigate = useNavigate();
  const isDark = useColorModeValue(false, true);

  const onNavigate = () => {
    navigate(`/app/customer-portal/${route}`);
  };

  return (
    <Box
      as="button"
      className="group"
      height={{ base: 150, md: 200 }}
      rounded="2xl"
      borderWidth={2}
      borderStyle="solid"
      borderColor="transparent"
      shadow="lg"
      display="flex"
      justifyContent="center"
      alignItems="center"
      overflow="hidden"
      position="relative"
      transition="300ms all"
      cursor="pointer"
      _hover={{ shadow: "2xl" }}
      _focus={{ scale: 0.98, borderColor: "green.500" }}
      onClick={onNavigate}
      padding={4}
      _dark={{ bg: "gray.950" }}
    >
      <Box
        className={isDark ? "darkHomeCard" : "homeCard"}
        transition="300ms all"
        _groupHover={{ scale: 1.05 }}
      />

      <VStack gap={3} zIndex={1}>
        <Icon
          zIndex={98}
          _groupHover={{ color: "green.500" }}
          _groupFocus={{ color: "green.500" }}
          color="gray.700"
          _dark={{ color: "gray.300" }}
          as={icon}
          fontSize={{ base: 32, md: 46 }}
          transition="300ms all"
        />

        <Text
          fontSize={{ base: 16, md: 20 }}
          fontWeight={600}
          color="gray.700"
          _groupFocus={{ color: "green.500" }}
          _groupHover={{ color: "green.500" }}
          zIndex={100}
          _dark={{ color: "gray.300", fontWeight: 600 }}
          transition="300ms all"
        >
          {name}
        </Text>
      </VStack>

      <Float
        placement="bottom-end"
        offsetX={{ base: 5, lg: 35 }}
        offsetY={{ base: 5, lg: 35 }}
        zIndex={0}
      >
        <Icon
          zIndex={98}
          _groupFocus={{ color: "green.500" }}
          _groupHover={{ color: "green.500" }}
          color="gray.100"
          _dark={{ color: "gray.800" }}
          as={icon}
          fontSize={{ base: 60, lg: 140 }}
          transition="300ms all"
        />
      </Float>
    </Box>
  );
};

// ============================================
// Customer Portal Navigation Tabs
// ============================================

const customerAppTabs: CustomerAppTabsType[] = [
  {
    name: "Unit Details",
    route: "details",
    icon: RiInformation2Line,
    isActive: true,
  },
  {
    name: "Booking Form",
    route: "bookingform",
    icon: HiOutlineClipboardDocumentList,
    isActive: true,
  },
  {
    name: "Cost Sheet",
    route: "costsheet",
    icon: GrDocumentStore,
    isActive: true,
  },
  {
    name: "Payment Schedule",
    route: "paymentschedule",
    icon: LuCalendarClock,
    isActive: true,
  },
  {
    name: "Payments History",
    route: "payments",
    icon: HiOutlineDocumentCurrencyRupee,
    isActive: true,
  },
  {
    name: "Agreement Progress",
    route: "AgrementProgress",
    icon: IoDocumentsOutline,
    isActive: true,
  },
  {
    name: "Demand Letter",
    route: "demandletter",
    icon: FaRegNewspaper,
    isActive: true,
  },
  {
    name: "Reference",
    route: "reference",
    icon: VscReferences,
    isActive: true,
  },
  {
    name: "Floor Plan",
    route: "floorplan",
    icon: GrObjectGroup,
    isActive: true,
  },
  {
    name: "Tickets",
    route: "tickets",
    icon: IoTicketOutline,
    isActive: true,
  },
];