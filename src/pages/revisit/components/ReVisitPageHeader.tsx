import { VStack, Text, HStack, Box, Button } from "@chakra-ui/react";
import { motion } from "motion/react";
import { useRevisitContext } from "../RevisitPage";
import { AiOutlineSchedule } from "react-icons/ai";
import { useBookingData } from "@/hooks/BookingDataProvider";

const MotionText = motion.create(Text);
const MotionHStack = motion.create(HStack);
const MotionButton = motion.create(Button);

const ReVisitPageHeader = () => {
  const { userBookingData } = useBookingData();
  const { visitLimit, visitRemaining } = userBookingData;

  const { loading, setActiveModalState } = useRevisitContext();

  return (
    <HStack
      w={"full"}
      justifyContent={"space-between"}
      flexDir={{ base: "column", md: "row" }}
      gap={{ base: 6, md: 2 }}
    >
      <VStack alignItems={"start"} w={"full"}>
        <MotionText
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5, ease: "easeInOut" }}
          fontSize={{ base: 40, md: 40, lg: 60 }}
          fontWeight={600}
          fontFamily={'"Playfair Display", serif'}
        >
          Revisit Your Flat
        </MotionText>

        <MotionHStack
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5, ease: "easeInOut" }}
          gap={{ base: 2, md: 10 }}
          fontSize={{ base: 16, md: 18 }}
          justifyContent={"start"}
          alignItems={"start"}
          fontWeight={{ base: "medium", md: "semibold" }}
          flexDir={{ base: "column", md: "row" }}
        >
          <HStack>
            <Box
              p={{ base: 3, md: 4 }}
              style={{
                background: "#ffffff",
                backgroundImage:
                  "linear-gradient(223deg,rgba(255, 255, 255, 1) 0%, rgb(199, 87, 87) 0%, rgb(87, 65, 10) 100%)",
              }}
              rounded={{ base: "sm", md: "lg" }}
            ></Box>

            <Text>Allocated Revisits : {visitLimit ?? "---"}</Text>
          </HStack>
          <HStack>
            <Box
              p={{ base: 3, md: 4 }}
              style={{
                background: "#ffffff",
                backgroundImage:
                  "linear-gradient(223deg,rgba(255, 255, 255, 1) 0%, rgba(87, 199, 133, 1) 0%, rgba(10, 87, 86, 1) 100%)",
              }}
              rounded={{ base: "sm", md: "lg" }}
            ></Box>
            <HStack>
              <Text>Remaining : </Text>
              <Text>{visitRemaining ?? "---"}</Text>
            </HStack>
          </HStack>
        </MotionHStack>
      </VStack>
      {!userBookingData.visitRequested && visitRemaining &&
      visitLimit &&
      visitRemaining > 0 &&
      visitRemaining <= visitLimit ? (
        <MotionButton
          ml={"auto"}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5, ease: "easeInOut" }}
          onClick={() => {
            setActiveModalState({ type: "request" });
          }}
          colorPalette={"green"}
          size={{ base: "sm", md: "md", lg: "xl" }}
          rounded={"lg"}
          disabled={loading || !visitRemaining || visitRemaining <= 0}
        >
          Request Visit <AiOutlineSchedule />
        </MotionButton>
      ) : null}
    </HStack>
  );
};

export default ReVisitPageHeader;
