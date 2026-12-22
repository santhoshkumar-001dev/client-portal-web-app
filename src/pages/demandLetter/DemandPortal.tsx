
import { Flex, HStack, VStack } from "@chakra-ui/react";
import { useState } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { RiBillLine } from "react-icons/ri";
import { AiOutlineStock } from "react-icons/ai";

import DemandMain from "./demand/DemandMain";
import InterestLetter from "./interest/InterestLetter";

const segmentItems = [
  {
    value: "Demand",
    label: (
      <HStack _dark={{ color: "gray.200" }}>
        <RiBillLine />
        Demand
      </HStack>
    ),
  },
  {
    value: "Interest",
    label: (
      <HStack _dark={{ color: "gray.200" }}>
        <AiOutlineStock />
        Interest
      </HStack>
    ),
  },
];

const DemandPortal = () => {
  const [seg, setSeg] = useState("Demand");

  const segmentHandler = (value: any) => {
    setSeg(typeof value === "string" ? value : value?.value ?? "Demand");
  };

  return (
    <Flex
      w="full"
      h="full"
      overflow="hidden"
      gap={4}
      flexDirection="column"
    >
      <HStack w="full" pt={2} px={2} justify="space-between">
        <SegmentedControl
          defaultValue="Demand"
          items={segmentItems}
          onValueChange={segmentHandler}
          borderRadius="sm"
          size="xs"
          h="fit"
          w="fit"
        />
      </HStack>

      {seg === "Demand" && <DemandMain />}

      {seg === "Interest" && (
        <VStack w="full" h="full" overflow="auto">
          <InterestLetter />
        </VStack>
      )}
    </Flex>
  );
};

export default DemandPortal;