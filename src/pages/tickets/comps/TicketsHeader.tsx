import { useState } from "react";
import type React from "react";
import { IoSearch } from "react-icons/io5";
import {
  LuCircleArrowRight,
  LuInfo,
  LuTicketPlus,
} from "react-icons/lu";
import { RiRefreshLine } from "react-icons/ri";
import { Badge, Button, HStack, Input, VStack } from "@chakra-ui/react";

import { Tooltip } from "@/components/ui/tooltip";
import {
  PopoverArrow,
  PopoverBody,
  PopoverContent,
  PopoverRoot,
  PopoverTrigger,
} from "@/components/ui/popover";

import CreateTicketModal from "./CreateTicketModal";
import type { TicketType } from "../TicketsPage";

type BookingHeaderType = {
  setTicketsArr: React.Dispatch<React.SetStateAction<TicketType[]>>;
  refreshBtnHandler: () => void;
  countData: {
    completedCount: number;
    pendingCount: number;
  };
  searchHandler: (searchInput: string) => void;
};

const TicketsHeader = ({
  refreshBtnHandler,
  countData,
  searchHandler,
}: BookingHeaderType) => {
  const [openSearchUnit, setOpenSearchUnit] = useState(false);
  const [inputVal, setInputValue] = useState("");
  const [createModalOpen, setCreateModalOpen] = useState(false);

  const submitSearch = () => {
    searchHandler(inputVal);
    setOpenSearchUnit(false);
  };

  return (
    <HStack w="full" justify="space-between" height="fit" overflowX="auto">
      <HStack>
        <Tooltip content="Refresh" showArrow>
          <Button
            size="xs"
            variant="outline"
            borderRadius="5px"
            onClick={refreshBtnHandler}
          >
            <RiRefreshLine />
          </Button>
        </Tooltip>

        <PopoverRoot
          open={openSearchUnit}
          positioning={{ placement: "bottom-end" }}
          onInteractOutside={() => setOpenSearchUnit(false)}
        >
          <PopoverTrigger asChild>
            <Button
              size="xs"
              variant="outline"
              borderRadius="5px"
              onClick={() => setOpenSearchUnit(true)}
            >
              <IoSearch />
            </Button>
          </PopoverTrigger>

          <PopoverContent className="crmApp">
            <PopoverArrow />
            <PopoverBody p={2}>
              <HStack gap={2}>
                <Input
                  size="sm"
                  value={inputVal}
                  onChange={(event) => setInputValue(event.target.value)}
                  placeholder="Search ticket"
                  onKeyDown={(event) => {
                    if (event.key === "Enter") submitSearch();
                  }}
                />
                <Button
                  size="xs"
                  variant="outline"
                  borderRadius="5px"
                  onClick={submitSearch}
                >
                  <LuCircleArrowRight />
                </Button>
              </HStack>
            </PopoverBody>
          </PopoverContent>
        </PopoverRoot>
      </HStack>

      <HStack>
        <PopoverRoot>
          <PopoverTrigger asChild>
            <Button size="xs" variant="outline" borderRadius="5px">
              <LuInfo />
            </Button>
          </PopoverTrigger>
          <PopoverContent w="fit">
            <PopoverArrow />
            <PopoverBody p={2}>
              <VStack gap={2}>
                <Badge size="sm" w="full" colorPalette="orange">
                  Pending - {countData.pendingCount}
                </Badge>
                <Badge size="sm" w="full" colorPalette="green">
                  Completed - {countData.completedCount}
                </Badge>
              </VStack>
            </PopoverBody>
          </PopoverContent>
        </PopoverRoot>

        <Button
          colorPalette="gray"
          variant="solid"
          size="xs"
          onClick={() => setCreateModalOpen(true)}
        >
          <LuTicketPlus /> Create Ticket
        </Button>
      </HStack>

      {createModalOpen && (
        <CreateTicketModal
          onClose={() => setCreateModalOpen(false)}
          onCreated={refreshBtnHandler}
        />
      )}
    </HStack>
  );
};

export default TicketsHeader;