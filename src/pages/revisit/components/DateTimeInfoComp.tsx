import { HStack, Icon, Text } from "@chakra-ui/react";
import { LuCalendar, LuClock } from "react-icons/lu";

const DateTimeInfoComp = ({ date, time }: { date: string; time: string }) => {
  const isodate = new Date(date);

  const day = String(isodate.getUTCDate()).padStart(2, "0");
  const month = String(isodate.getUTCMonth() + 1).padStart(2, "0");
  const year = isodate.getUTCFullYear();

  const formattedDate = `${day}-${month}-${year}`;

  const RailHours = +time.split(":")[0];
  const minutes = time.split(":")[1];
  const AMPM = RailHours > 12 ? "PM" : "AM";
  const Hours = RailHours > 12 ? RailHours - 12 : RailHours;

  const formattedTime = `${Hours}:${minutes}${AMPM}`;
  return (
    <HStack gap={4} fontWeight={"medium"} fontSize={"sm"}>
      <Text display={"flex"} alignItems={"center"} gap={1}>
        <Icon color={"green"}>
          <LuCalendar />
        </Icon>
        {formattedDate}
      </Text>
      <Text display={"flex"} alignItems={"center"} gap={1}>
        <Icon color={"green"}>
          <LuClock />
        </Icon>
        {formattedTime}
      </Text>
    </HStack>
  );
};

export default DateTimeInfoComp;
