
import { Box, Container, VStack } from "@chakra-ui/react";
import { useRef, useState } from "react";
import { Outlet } from "react-router-dom";
import "../css/CRMApp.css";

import { ErrorBoundary } from "react-error-boundary";
import AppNavHeader from "./header/AppNavHeader";
import BreadCrumbsComp from "@/components/BreadCrumbsComp";
import { BookingDataProvider } from "@/hooks/BookingDataProvider";
import ErrorFallBack from "@/lib/errorBoundary/ErrorFallback";
import LogoutModal from "./login-page/LogoutModal";

const CustomerAppRoot = () => {
  const crmOuterRef = useRef<HTMLDivElement | null>(null);
console.log("CustomerAppRoot rendered");
  const [isLogoutOpen, setIsLogoutOpen] = useState(false);

  return (
    <BookingDataProvider>
      <ErrorBoundary FallbackComponent={ErrorFallBack}>
        <VStack
          w="full"
          h="svh"
          className="crmApp"
          ref={crmOuterRef}
          align="start"
          overflow="hidden"
          gap={0}
          flexDir="column"
        >
          {/* Header */}
          <Box w="full" position="sticky" top="0" zIndex="100">
            <AppNavHeader />
          </Box>

          {/* Main content */}
          <Box w="full" flex="1" overflowY="auto">
            <Container
              w="full"
              h="full"
              flex={1}
              display="flex"
              flexDir="column"
              px={{ base: 2, md: 4 }}
              py={2}
            >
              <BreadCrumbsComp />
              <Outlet />
            </Container>
          </Box>

          {/* Logout modal */}
          <LogoutModal
            open={isLogoutOpen}
            onOpenChange={() => setIsLogoutOpen(false)}
          />
        </VStack>
      </ErrorBoundary>
    </BookingDataProvider>
  );
};

export default CustomerAppRoot;
