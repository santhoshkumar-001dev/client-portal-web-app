import { useBookingData } from '@/hooks/BookingDataProvider';
import { formatIndianAmt } from '@/utils/HelperFunctions';
import { Box, HStack, Span, Text, VStack } from "@chakra-ui/react";
import { useState } from "react";
import { FaInfoCircle } from "react-icons/fa";
import { IoMdArrowDropdown } from "react-icons/io";
import type { FlatValuesTypes } from '../Transections';

const SumPop = (props: { flatValues: FlatValuesTypes }) => {
  const { flatValues } = props;

  const { project, userBookingData } = useBookingData();
  const [control, setControl] = useState({
    show: true,
    pageLoading: true,
  });

  // const allowedProject = ["Square"];
  const [cumulative] = useState({
    scheme: userBookingData[0]?.selectedScheme || "",
    totalGstValue: 0,
    totalFlatCost: flatValues.totalFlatValue || 0,
    totalAgreementCost: flatValues.totalAgreementValue || 0,
    totalAmountRecived: flatValues.totalAmountReceived || 0,
    agreementBalanceAmt: flatValues.agreementBalanceAmount || 0,
    totalBalanceAmt: flatValues.totalBalanceAmount || 0,
  });


  const hideHandler = () => setControl((prev) => ({ ...prev, show: !prev?.show }));

  return (
    <Box
      position={"absolute"}
      bottom={"5"}
      right={{ base: "10px", sm: "50px", md: "70px" }}
      // w={control?.show ? { base: "full", sm: "75%", md: "50%", lg: "35%" } : "35px"}
      // w={control?.show ? { base: "300px", sm: "60%", md: "50%", lg: "35%" } : "35px"}
      //  w={control?.show ? "300px" : "35px"} 
      w={control?.show
        ? { base: "300px", sm: "60%", md: "50%", lg: "30%" }
        : { base: "35px" }}
      h={"fit"}
      fontSize={"sm"}
      borderRadius={control?.show ? "lg" : "lg"}
      p={"1.5"}
      shadow={"xl"}
      bgColor={"white"}
      _dark={{ bgColor: "black", color: "gray.300" }}
    >
      <VStack align={"end"} justify={"space-between"} w={"full"}>
        <HStack
          py={"2"}
          px={"1"}
          align={"center"}
          onClick={hideHandler}
          cursor={"pointer"}
          justify={"space-between"}
          color={"gray.500"}
          fontWeight={"400"}
          textWrap={"nowrap"}
          w={"full"}
        >
          {control?.show ? <Text> Hide Details</Text> : null}
          {control?.show ? (
            <IoMdArrowDropdown color="red" size={22} />
          ) : (
            <Span color="black" _dark={{ color: "white" }}>
              <FaInfoCircle />
            </Span>
          )}
        </HStack>

        {control?.show ? (
          <VStack align={"end"} gap={"3"} w={"full"} fontWeight={"400"}>
            {/* <HStack
              gap={"2"}
              justify={"space-between"}
              w={"full"}
              p={"1"}
              borderBottomWidth={"1px"}
            >
              <Text textWrap={"nowrap"}>Scheme</Text>
              <Text textWrap={"nowrap"}>{cumulative?.scheme}</Text>
            </HStack> */}

            {/* {allowedProject?.includes(project) && (
              <HStack
                gap={"2"}
                justify={"space-between"}
                w={"full"}
                p={"1"}
                borderBottomWidth={"1px"}
              >
                <Text textWrap={"nowrap"}>Total Value (GST)</Text>
                <Text textWrap={"nowrap"}>{cumulative?.totalGstValue}</Text>
              </HStack>
            )} */}

            <HStack
              gap={"2"}
              justify={"space-between"}
              w={"full"}
              p={"1"}
              borderBottomWidth={"1px"}
            >
              <Text textWrap={"nowrap"}>Total Flat Cost</Text>
              <Text textWrap={"nowrap"}>
                {formatIndianAmt(cumulative?.totalFlatCost)}
              </Text>
            </HStack>

            {project !== "Crown" && (
              <HStack
                gap={"2"}
                justify={"space-between"}
                w={"full"}
                p={"1"}
                borderBottomWidth={"1px"}
              >
                <Text textWrap={"nowrap"}>Total Agreement Cost</Text>
                <Text textWrap={"nowrap"}>
                  {formatIndianAmt(cumulative?.totalAgreementCost)}
                </Text>
              </HStack>
            )}

            <HStack
              gap={"2"}
              justify={"space-between"}
              w={"full"}
              p={"1"}
              borderBottomWidth={"1px"}
            >
              <Text textWrap="nowrap" fontWeight="550">Total Amount Received</Text>
              <Text textWrap="nowrap" fontWeight="550">
                {formatIndianAmt(cumulative?.totalAmountRecived)}
              </Text>
            </HStack>

            {project !== "Crown" && (
              <HStack gap={"2"} justify={"space-between"} w={"full"} p={"1"}>
                <Text textWrap={"nowrap"}>Agreement Balance Due</Text>
                <Text textWrap={"nowrap"}>
                  {formatIndianAmt(cumulative?.agreementBalanceAmt)}
                </Text>
              </HStack>
            )}

            <HStack gap={"2"} justify={"space-between"} w={"full"} p={"1"}>
              <Text textWrap="nowrap" fontWeight="550">Total Balance Due</Text>
              <Text textWrap="nowrap" fontWeight="550">
                {formatIndianAmt(cumulative?.totalBalanceAmt)}
              </Text>
            </HStack>
          </VStack>
        ) : null}
      </VStack>
    </Box >
  );
};

export default SumPop;
