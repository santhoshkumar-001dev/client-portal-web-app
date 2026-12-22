
import { VStack, Text, HStack, Box, Button } from "@chakra-ui/react";
import { motion } from "motion/react";
import { useRevisitContext } from "../RevisitPage";
import { AiOutlineSchedule } from "react-icons/ai";

const MotionText = motion.create(Text);
const MotionHStack = motion.create(HStack);
const MotionButton = motion.create(Button);

const ReVisitPageHeader = () => {
  const { loading, setActiveModalState } = useRevisitContext();

  // Temporary dummy data
  const visitLimit = 5;
  const visitRemaining = 3;
  const visitRequested = false;

  return (
    <HStack
      w="full"
      justifyContent="space-between"
      flexDir={{ base: "column", md: "row" }}
      gap={{ base: 6, md: 2 }}
    >
      <VStack alignItems="start" w="full">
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
          justifyContent="start"
          alignItems="start"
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
            />

            <Text>Allocated Revisits : {visitLimit}</Text>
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
            />

            <HStack>
              <Text>Remaining : </Text>
              <Text>{visitRemaining}</Text>
            </HStack>
          </HStack>
        </MotionHStack>
      </VStack>

      {!visitRequested && visitRemaining > 0 && (
        <MotionButton
          ml="auto"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5, ease: "easeInOut" }}
          onClick={() => {
            setActiveModalState({ type: "request" });
          }}
          colorPalette="green"
          size={{ base: "sm", md: "md", lg: "xl" }}
          rounded="lg"
          disabled={loading}
        >
          Request Visit <AiOutlineSchedule />
        </MotionButton>
      )}
    </HStack>
  );
};

export default ReVisitPageHeader;
