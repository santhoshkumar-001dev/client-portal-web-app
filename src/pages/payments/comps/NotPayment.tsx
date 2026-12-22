import { Image, Text, VStack } from "@chakra-ui/react";
import coinSvg from "../../../assets/svg/coin.svg";
import { timeStampToDate } from '@/utils/HelperFunctions';
import type { BookingsTabData } from "@/utils/crmTypes";

const NotPayment = (props: {bookedDate:BookingsTabData['bookedOn']}) => {
  const { bookedDate } = props;
  const dateFromTimestamp: any = new Date(bookedDate?.seconds * 1000);
  const currentDate: any = new Date();
  const diffInMilliseconds = currentDate - dateFromTimestamp;
  const diffInDays = Math.floor(diffInMilliseconds / (1000 * 60 * 60 * 24));
  return (
    <VStack w={"full"} h={"full"}>
      <Image src={coinSvg} alt="Payment Coin" w={"52"} />
      {bookedDate?.seconds ? (
        <>
          <Text color={"red"}>The payment process is yet to begin.</Text>
          <Text>
            This booking dated {timeStampToDate(bookedDate, "date")} , has
            experienced a delay of {diffInDays} days.
          </Text>
        </>
      ) : (
        <Text color={"red"}>Unit is Not Booked</Text>
      )}
    </VStack>
  );
};

export default NotPayment;
