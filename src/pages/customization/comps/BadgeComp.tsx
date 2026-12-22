import { Badge } from "@chakra-ui/react";

// From CSM
import type { CusRowType } from "@/pages/customization/utils/types";

const BadgeComp = ({
  status,
  size = "sm",
}: {
  status: CusRowType["status"];
  size?: any;
}) => {
  const colorP: any = () => {
    switch (status) {
      case "Completed":
        return "green";
      case "Requested":
        return "pink";
      case "Pending":
        return "orange";
      case "Cancelled":
        return "red";
      default:
        return "gray";
    }
  };

  return (
    <Badge colorPalette={colorP()} size={size}>
      {status}
    </Badge>
  );
};

export default BadgeComp;
