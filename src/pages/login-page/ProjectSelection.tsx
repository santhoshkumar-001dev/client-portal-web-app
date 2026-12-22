import {
  VStack,
  Heading,
  Box,
  Grid,
  Text,
  Container,
  Image,
  Progress,
  Card,
} from "@chakra-ui/react";

import whiteLogo from "@/assets/logo/logo-white.png";
import { motion } from "framer-motion";
import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { showErrorToast } from "@/utils/HelperFunctions";
import LogoImage from "@/components/local/LogoImage";
import sidharthSquareLogo from "@/assets/logo/sidharth-square-logo.png";
import { customerPortalAxiosInstance } from "@/lib/axios/crmAxiosInstance";
import { useAuth } from "@/hooks/AuthProvider";
import type { ActiveProjectType } from "@/types/alltypes.types";

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const ProjectSelection = () => {
  const { setSelectedProject } = useAuth();

  const MotionGrid = motion(Grid);
  const [fetchState, setFetchState] = useState<{
    loading: boolean;
    error: boolean;
  }>({
    loading: true,
    error: false,
  });

  const [activeProjectsData, setActiveProjectsData] = useState<
    ActiveProjectType[] | null
  >(null);

  //? ========= Get Projects for Selection ==========
  const getActiveProjects = async () => {
    try {
      setFetchState((prev) => ({ ...prev, loading: true }));
      const response = await customerPortalAxiosInstance("projects/active");
      console.log("response: ", response);

      if (response) {
        setActiveProjectsData(response?.data?.activeProjects ?? []);
      }
    } catch (err) {
      showErrorToast(err);
      setFetchState((prev) => ({ ...prev, error: true }));
    } finally {
      setFetchState((prev) => ({ ...prev, loading: false }));
    }
  };

  //? ======== Fetcher Effect ============
  useEffect(() => {
    getActiveProjects();
  }, []);

  if (fetchState.loading && !activeProjectsData) {
    return (
      <Container h={"svh"}>
        <Box
          w="full"
          minH="vh"
          display={"flex"}
          justifyContent={"center"}
          alignItems={"center"}
        >
          {/* <LogoImage /> */}
          <VStack maxW="240px">
            <Image
              width={{ base: "80%", md: 240 }}
              src={whiteLogo}
              alt="Sidharth Logo"
            />
            <Progress.Root w={"full"} value={null} size={"sm"} animated>
              <Progress.Track>
                <Progress.Range />
              </Progress.Track>
            </Progress.Root>
          </VStack>
          {/* <Spinner size={"lg"} color={"white"} /> */}
        </Box>
      </Container>
    );
  }
  return (
    <VStack justifyContent={"start"} alignItems={"start"} gap={4} py={6}>
      <Card.Root>
        <Card.Body p={3}>
          <LogoImage />
        </Card.Body>
      </Card.Root>
      <VStack gap={0} justifyContent={"start"} alignItems={"start"}>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5, ease: "easeInOut" }}
        >
          <Heading
            size={{ base: "md", md: "xl" }}
            color="white"
            // fontStyle={"italic"}
            textAlign="left"
            w={"full"}
          >
            Select Your Project
          </Heading>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6, ease: "easeInOut" }}
        >
          <Text
            mb="3"
            fontSize={{ base: "sm", md: "md" }}
            color="gray.300"
            textAlign="left"
          >
            Choose your residence from the list below to sign in to your portal
          </Text>
        </motion.div>
      </VStack>
      <motion.div
        // variants={containerVariants}
        // initial="hidden"
        // whileInView="show" // Triggers when the CONTAINER enters view
        // viewport={{ once: true, amount: 0.25 }}
        style={{ width: "100%" }}
      >
        <MotionGrid
          gap="6"
          gridTemplateColumns={{
            base: "repeat(2,1fr)",
            md: "repeat(3,1fr)",
            lg: "repeat(4,1fr)",
            xl: "repeat(5,1fr)",
          }}
          w="full"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          style={{ width: "100%" }}
        >
          {activeProjectsData?.map((project, i) => {
            return (
              <ProjectCard
                project={project}
                key={i}
                setSelectedProject={setSelectedProject}
              />
            );
          })}
        </MotionGrid>
      </motion.div>
    </VStack>
  );
};

export default ProjectSelection;

const ProjectCard = ({
  project,
  setSelectedProject,
}: {
  project: ActiveProjectType;
  setSelectedProject: Dispatch<SetStateAction<ActiveProjectType | null>>;
}) => {
  const { name, logoUrl, location } = project;
  // 2. Define the Card (Child)
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };
  return (
    <motion.div variants={cardVariants}>
      <Box
        onClick={() => setSelectedProject(project)}
        // bg={"white"}
        rounded={"2xl"}
        h={"full"}
        p={6}
        display={"flex"}
        flexDirection={"column"}
        justifyContent={"center"}
        alignItems={"center"}
        bgImage={"linear-gradient(90deg, #f6fdf7 0%, #e6fff8 100%)"}
        // backdropFilter={"blur(4px)"}
        flex={1}
        gap={4}
        cursor={"pointer"}
        transform="translateY(0)"
        transition="transform 0.3s ease"
        _hover={{ transform: "translateY(-6px)" }}
        _active={{ transform: "scale(0.98)" }}
      >
        <Image
          src={logoUrl ?? sidharthSquareLogo}
          rounded={"lg"}
          alt={`${name} logo`}
          h={{ base: 100, md: 100, lg: 120, xl: 140 }}
          w={{ base: 100, md: 100, lg: 120, xl: 140 }}
          objectFit="contain"
          loading="lazy"
        />
        <VStack gap={2}>
          <Text
            fontWeight={"bold"}
            textTransform={"uppercase"}
            color={"black"}
            textAlign={"center"}
            fontSize={{ base: "md", md: "xl" }}
            lineHeight={1.2}
          >
            {name}
          </Text>
          <Text
            fontWeight={"semibold"}
            textTransform={"uppercase"}
            color={"gray.500"}
            fontSize={{ base: "xs", md: "sm" }}
          >
            {location}
          </Text>
        </VStack>
      </Box>
    </motion.div>
  );
};
