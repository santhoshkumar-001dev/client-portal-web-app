import { Heading, Text, VStack } from "@chakra-ui/react";
import { motion } from "motion/react";

const LoginHero = () => {
  // const { logoUrl, name, location } = selectedProject
  return (
    <VStack
      alignItems="start"
      justifyContent={"center"}
      // position={"relative"}
      w={"full"}
      h={"100%"}
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5, ease: "easeInOut" }}
      >
        <Heading size="2xl" color="white" textAlign="left" w={"full"}>
          {/* Seamless Customer Experience for Your New Home buying Journey */}A
          Seamless Digital Experience for Your Homeownership Journey
        </Heading>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.6, ease: "easeInOut" }}
      >
        {/* <Text mb="3" fontSize="md" color="gray.300" textAlign="center">
                    Stay informed, track progress, and connect with your project team—all in one place. Our customer app simplifies communication and enhances transparency throughout your New Home experience.
                </Text> */}
        <Text mb="3" fontSize="md" color="gray.300" textAlign="left">
          Access your flat details, monitor construction progress, view payment
          schedules, and stay connected with your project team—all in one secure
          and easy-to-use customer app designed for your new home journey.
        </Text>
      </motion.div>
    </VStack>
  );
};

export default LoginHero;
