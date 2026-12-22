import { VStack, HStack, Button, Box } from "@chakra-ui/react";
import { useMemo, useState } from "react";
import { LuFiles, LuIndianRupee } from "react-icons/lu";
import { TbListDetails } from "react-icons/tb";
import CusDetailsTab from "./Tabs/details/CusDetailsTab";
import FilesTab from "./Tabs/files/FilesTab";
import CusPaymentsPage from "./Tabs/payments/CusPaymentsPage";
import type { CusRowType } from "./utils/types";

const CustomizationDetails = ({ data }: { data: CusRowType }) => {
  const [activeRoute, setActiveRoute] = useState<string>("details");

  const allowedCusPreviewTabs = [
    {
      title: "Details",
      route: "details",
      icon: <TbListDetails size={16} />,
    },
    {
      title: "Payments",
      route: "payments",
      icon: <LuIndianRupee size={16} />,
    },
    {
      title: "Files",
      route: "files",
      icon: <LuFiles size={16} />,
    },
  ];

  const handleActiveRoute = (name: string) => {
    setActiveRoute(name);
  };

  const ContentComponent = useMemo(() => {
    switch (activeRoute) {
      case "details":
        return <CusDetailsTab data={data} />;
      case "payments":
        return <CusPaymentsPage data={data} />;
      case "files":
        return <FilesTab data={data} />;
    }
  }, [activeRoute,data]);

  return (
    <VStack flex={1} display={"flex"} w={"full"} h={"full"} px={3}>
      <HStack w={"full"}>
        {allowedCusPreviewTabs.map((data) => {
          return (
            <Button
              px={3}
              rounded={"md"}
              onClick={() => {
                handleActiveRoute(data.route);
              }}
              colorPalette={"green"}
              variant={data.route == activeRoute ? "solid" : "plain"}
              fontSize={12}
              size={"sm"}
            >
              {data.icon} {data.title}
            </Button>
          );
        })}
      </HStack>
      <Box flex={1} w={"full"}>
        {ContentComponent}
      </Box>
    </VStack>
  );
};

export default CustomizationDetails;
