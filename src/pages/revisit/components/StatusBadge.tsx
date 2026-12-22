import type { RevisitDataType } from "@/types/revisit";
import { Badge, type ColorPalette } from "@chakra-ui/react";
import { FaRegCalendarCheck, FaRegCheckCircle } from "react-icons/fa";
import { FaClockRotateLeft } from "react-icons/fa6";
import type { IconType } from "react-icons/lib";
import { MdCancelPresentation } from "react-icons/md";
import { TbMessage2Question, TbUserCancel } from "react-icons/tb";

const StatusBadge = ({ status }: { status: RevisitDataType["status"] }) => {
  const colorMap: Record<RevisitDataType["status"], ColorPalette> = {
    requested: "orange",
    rescheduled: "purple",
    scheduled: "blue",
    cancelled: "gray",
    rejected: "red",
    completed: "green",
  };

  const StatIcon: Record<RevisitDataType["status"], IconType> = {
    requested: TbMessage2Question,
    cancelled: MdCancelPresentation,
    rejected: TbUserCancel,
    rescheduled: FaClockRotateLeft,
    scheduled: FaRegCalendarCheck,
    completed: FaRegCheckCircle,
  };

  const StatIconTag = StatIcon[status];

  return (
    <Badge colorPalette={colorMap[status]} textTransform={"capitalize"}>
      {<StatIconTag />}
      {status}
    </Badge>
  );
};

export default StatusBadge;
