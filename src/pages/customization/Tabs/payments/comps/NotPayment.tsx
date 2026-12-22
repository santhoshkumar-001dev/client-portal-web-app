import { Image, Text, VStack } from "@chakra-ui/react";
import coinSvg from "../../../../../assets/svg/coin.svg";

const NotPayment: React.FC = () => {
  return (
    <VStack w="full" h="full">
      <Image src={coinSvg} alt="Payment Coin" w="52" />
      <>
        <Text color="red" fontSize={"sm"}>
          The customization payment process is yet to begin.
        </Text>
        <Text fontSize={"sm"}>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Atque neque
          sapiente soluta alias corporis mollitia.
        </Text>
      </>
    </VStack>
  );
};

export default NotPayment;
