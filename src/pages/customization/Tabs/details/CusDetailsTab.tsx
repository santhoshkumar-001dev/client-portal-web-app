import {
  HStack,
  VStack,
  Box,
  Text,
  Image,
  Stack,
  Badge,
} from "@chakra-ui/react";
import unitSvg from "@/assets/svg/unit.svg";
import mailSvg from "@/assets/svg/mail.svg";
import phoneSvg from "@/assets/svg/phone.svg";
import BadgeComp from "../../comps/BadgeComp";
import CustomizationChat from "../../comps/chat/CustomizationChat";

import type { CusRowType } from "@/pages/customization/utils/types";
import { FaMoneyBill1Wave } from "react-icons/fa6";
import { GrMoney } from "react-icons/gr";

const CusDetailsTab = ({ data }: { data: CusRowType }) => {
  // console.log(data);
  return (
    <Stack h={"fit"} w={"full"} direction={{ base: "column", lg: "row" }}>
      <VStack
        flex={2}
        py={2}
        justifyContent={"start"}
        alignItems={"flex-start"}
        h={"full"}
        p={4}
      >
        <VStack align="start" gap={3} w={"full"}>
          <HStack
            flexDirection={{ base: "column", sm: "row" }}
            w={"full"}
            gap="4"
          >
            <Text
              fontWeight="600"
              color="green.600"
              _dark={{ color: "green.400" }}
              fontSize={{ base: "sm", md: "lg" }}
            >
              {data.clientDetails.name}
            </Text>
            {/* {showBookingStatus(rowData?.status)} */}
            <BadgeComp status={data.status} size={"md"} />
          </HStack>

          <HStack>
            <Image src={unitSvg} alt="phone" w="4" />
            <Text
              color="gray.600"
              textWrap="pretty"
              _dark={{ color: "gray.300" }}
              fontSize={{ base: "xs", sm: "sm" }}
            >
              {/* {rowData?.bookedUnitNumber} */}
              {data.unitNumber}
            </Text>
          </HStack>
          <HStack>
            <Image src={mailSvg} alt="email" w="4" />
            <Text
              color="gray.600"
              textWrap="pretty"
              _dark={{ color: "gray.300" }}
              fontSize={{ base: "xs", sm: "sm" }}
            >
              {/* {rowData?.emailId.toString().split(",").join("  ,  ")} */}
              {data.clientDetails.emailId}
            </Text>
          </HStack>
          <HStack>
            <Image src={phoneSvg} alt="phone" w="4" />
            <Text
              color="gray.600"
              textWrap="pretty"
              _dark={{ color: "gray.300" }}
              fontSize={{ base: "xs", sm: "sm" }}
            >
              {/* {conStructPhone}
               */}
              {data.clientDetails.phoneNo}
            </Text>
          </HStack>
        </VStack>
        <VStack w={"full"} mt={4} alignItems={"start"} justifyContent={"start"}>
          <HStack>
            <FaMoneyBill1Wave color="green" />
            <Text
              color="gray.600"
              textWrap="pretty"
              _dark={{ color: "gray.300" }}
              fontSize={{ base: "xs", sm: "sm" }}
            >
              Initial Amount :
            </Text>
            <Badge
              size={"md"}
              colorPalette={data.isInitialPaymentReceived ? "green" : "red"}
            >
              {data.isInitialPaymentReceived ? "Paid" : "Not Paid"}
            </Badge>
          </HStack>
          {data.totalEstimatedCost && data.totalEstimatedCost > 0 ? (
            <HStack>
              <GrMoney />
              <Text
                color="gray.600"
                textWrap="pretty"
                _dark={{ color: "gray.300" }}
                fontSize={{ base: "xs", sm: "sm" }}
              >
                Total Estimated Cost:
                {data.totalEstimatedCost && data.totalEstimatedCost > 0
                  ? "₹" + data.totalEstimatedCost
                  : "Total Cost Not Added"}
              </Text>
            </HStack>
          ) : (
            <></>
          )}
        </VStack>
        <Box mt={4}>
          <VStack w={"full"} justifyContent={"start"} alignItems={"start"}>
            <Text
              fontSize={16}
              color={"gray.900"}
              _dark={{ color: "gray.100" }}
              textTransform={"capitalize"}
              textAlign={"left"}
              fontWeight={500}
            >
              Request message
            </Text>
            <Text
              color={"gray.700"}
              _dark={{ color: "gray.300", bg: "gray.950" }}
              p={3}
              fontSize={"md"}
              bg={"gray.50"}
              rounded={"md"}
            >
              I hope this message finds you well. We are in the process of
              selecting a qualified contractor for the construction of a new
              apartment development located at Crown. The project will include
              approximately residential units with related site works and
              amenities. We invite your firm to review the project details and
              submit a construction proposal, including estimated costs,
              timelines, and any relevant experience with similar projects.
              Please confirm your interest, and we will provide the full set of
              drawings and specifications. If possible, we would appreciate
              receiving your proposal by 12/05/2025. Should you have any
              questions or require additional information, please don’t hesitate
              to contact me directly.
            </Text>
          </VStack>
        </Box>
      </VStack>

      <Box display={"flex"} flex={1} height={"full"} flexDir={"column"} gap={2}>
        <CustomizationChat customizationData={data} />
      </Box>
    </Stack>
  );
};

export default CusDetailsTab;
