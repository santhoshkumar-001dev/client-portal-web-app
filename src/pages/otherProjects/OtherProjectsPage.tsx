import { PageLoader } from "@/components/PageLoader";
import useFetchingStateHook from "@/hooks/useFetchingStateHook";
import { customerPortalAxiosInstance } from "@/lib/axios/crmAxiosInstance";
import type { ErrorToastType } from "@/utils/crmTypes";
import { showErrorToast } from "@/utils/HelperFunctions";
import { Box, Grid, VStack, Text, Link } from "@chakra-ui/react";
import { useEffect, useState } from "react";

interface otherProjectsType {
  projectName: string;
  name: string;
  logoUrl: string;
  location: string;
}

const OtherProjectsPage = () => {
  const { loading, setLoading } = useFetchingStateHook();

  const [otherProjects, setOtherProjects] = useState<
    otherProjectsType[] | null
  >([]);

  // const data: otherProjectsType[] = [
  //   {
  //     projectName: "Solitaire",
  //     name: "Sidharth Solitaire",
  //     location: "Ekkatuthangal",
  //     logoUrl: "https://www.sidharthhousing.in/sidharth-solitaire/",
  //   },
  // ];

  const getOtherProjects = async () => {
    try {
      setLoading(true);

      const { status, data } =
        await customerPortalAxiosInstance.get("projects/others");
      const { upcomingProjects } = data;
      console.log("upcomingProjects: ", upcomingProjects);
      console.log("status: ", status);
      console.log("data: ", data);

      if (status === 200) {
        setOtherProjects(upcomingProjects || []);
      }
    } catch (err) {
      showErrorToast(err as ErrorToastType);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getOtherProjects();
  }, []);

  if (loading && otherProjects) {
    <Box w={"full"} h={"60vh"}>
      <PageLoader />
    </Box>;
  }

  return (
    <Box py={10}>
      <Grid
        templateColumns={{
          base: "repeat(1,1fr)",
          md: "repeat(2,1fr)",
          lg: "repeat(3,1fr)",
          xl: "repeat(3,1fr)",
        }}
        gap={4}
      >
        {otherProjects?.map((data, idx) => {
          return <UpcomingCard key={idx} data={data} />;
        })}
      </Grid>
    </Box>
  );
};

export default OtherProjectsPage;

const UpcomingCard = ({ data }: { data: otherProjectsType }) => {
  return (
    <Link
      href={
        data.logoUrl && data.logoUrl.length
          ? data.logoUrl
          : "https://www.sidharthhousing.in"
      }
      target="_blank"
      className="group"
      data-state="open"
      _open={{
        animation: "fade-in 300ms ease-out",
      }}
      height={200}
      rounded={"2xl"}
      border={2}
      borderStyle={"solid "}
      borderColor={"transparent"}
      shadow={"lg"}
      display={"flex"}
      justifyContent={"center"}
      alignItems={"center"}
      overflow={"hidden"}
      position={"relative"}
      transition={"300ms all"}
      cursor={"pointer"}
      _hover={{ shadow: "2xl" }}
    >
      <Box
        className={"upcomingCard"}
        transition={"300ms all"}
        _groupHover={{ scale: 1.1 }}
      ></Box>
      <VStack
        gap={3}
        w={"full"}
        h={"full"}
        justifyContent={"center"}
        alignItems={"center"}
        backgroundColor={"black/60"}
        _groupHover={{ backgroundColor: "black/40" }}
        transition={"300ms all"}
        zIndex={100}
      >
        <Text
          fontSize={{ base: 18, md: 26 }}
          fontWeight={600}
          color={"white"}
          _groupHover={{ color: "green.300" }}
          transition={"300ms all"}
          fontFamily={'"Playfair Display", serif'}
        >
          {data.name} <br /> {data.location}
        </Text>
      </VStack>
    </Link>
  );
};
