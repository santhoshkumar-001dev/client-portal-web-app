import { Breadcrumb, Icon, Text } from "@chakra-ui/react";
import { useMemo } from "react";
import { PiHouse } from "react-icons/pi";
import { useLocation, useNavigate } from "react-router-dom";

const BreadCrumbsComp = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const pathName = useMemo(() => {
    const currentPath = location.pathname.split("/")[3];

    if (!currentPath) {
      return false;
    }

    switch (currentPath) {
      case "home":
        return false;
      case "bookingform":
        return "Booking form";
      case "costsheet":
        return "Cost Sheet";
      case "paymentschedule":
        return "Payment Schedule";
      case "AgrementProgress":
        return "Agreements";
      case "demandletter":
        return "demand letter";
      case "floorplan":
        return "Floor Plan";
      case "constructionProgress":
        return "Construction Progress";
      case "otherProjects":
        return "Other Projects";
      case "parentDoucments":
        return "Parent Documents";
      default:
        return currentPath;
    }
  }, [location.pathname]);

  if (!pathName) {
    return;
  }

  return (
    <Breadcrumb.Root size={{ sm: "sm", md: "lg" }} px={2} mb={2}>
      <Breadcrumb.List gap={1}>
        <Breadcrumb.Item
          display={"flex"}
          flexDir={"row"}
          gap={1}
          alignItems={"center"}
          onClick={() =>
            navigate("/app/customer-portal/home", { replace: true })
          }
          cursor={"pointer"}
          className="group"

          // asChild
        >
          <Icon
            as={PiHouse}
            _groupHover={{ color: "green.500" }}
            fontWeight={600}
            size={"md"}
            transition={"300ms all "}
          />

          <Text
            textTransform={"capitalize"}
            _groupHover={{ color: "green.500", textDecoration: "underline" }}
            fontWeight={500}
            transition={"300ms all "}
          >
            Home
          </Text>
          {/* <Link to={"/app/customer-portal/home"}>
          </Link> */}
        </Breadcrumb.Item>
        <Breadcrumb.Separator />

        <Breadcrumb.Item>
          <Breadcrumb.CurrentLink>
            <Text textTransform={"capitalize"} fontWeight={500}>
              {pathName}
            </Text>
          </Breadcrumb.CurrentLink>
        </Breadcrumb.Item>
      </Breadcrumb.List>
    </Breadcrumb.Root>
  );
};

export default BreadCrumbsComp;
