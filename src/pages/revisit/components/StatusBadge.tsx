
import { Badge, type ColorPalette } from "@chakra-ui/react";
import { FaRegCalendarCheck, FaRegCheckCircle } from "react-icons/fa";
import { FaClockRotateLeft } from "react-icons/fa6";
import type { IconType } from "react-icons/lib";
import { MdCancelPresentation } from "react-icons/md";
import { TbMessage2Question, TbUserCancel } from "react-icons/tb";

type RevisitStatus =
  | "pending"
  | "requested"
  | "rescheduled"
  | "scheduled"
  | "cancelled"
  | "rejected"
  | "completed";

const StatusBadge = ({ status }: { status: RevisitStatus }) => {
  const colorMap: Record<RevisitStatus, ColorPalette> = {
    requested: "orange",
    rescheduled: "purple",
    scheduled: "blue",
    cancelled: "gray",
    rejected: "red",
    completed: "green",
    pending: "green",
  };

  const StatIcon: Record<RevisitStatus, IconType> = {
    requested: TbMessage2Question,
    cancelled: MdCancelPresentation,
    rejected: TbUserCancel,
    rescheduled: FaClockRotateLeft,
    scheduled: FaRegCalendarCheck,
    completed: FaRegCheckCircle,
    pending: FaRegCheckCircle,
  };

  const StatIconTag = StatIcon[status];

  return (
    <Badge colorPalette={colorMap[status]} textTransform="capitalize">
      <StatIconTag />
      {status}
    </Badge>
  );
};

export default StatusBadge;
