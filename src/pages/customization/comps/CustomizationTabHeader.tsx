import { IoSearch } from "react-icons/io5";
import { LuCircleArrowRight } from "react-icons/lu";
import { Tooltip } from "@/components/ui/tooltip";
import {
  Badge,
  createListCollection,
  HStack,
  Portal,
  Select,
} from "@chakra-ui/react";
import { Button, Input } from "@chakra-ui/react";
import {
  PopoverArrow,
  PopoverBody,
  PopoverContent,
  PopoverRoot,
  PopoverTrigger,
} from "@/components/ui/popover";
import React, { useRef, useState } from "react";
import { RiRefreshLine } from "react-icons/ri";

type customizeHeaderType = {
  refreshBtnHandler: () => void;
  countData: number;
  status: "Requested" | "Pending" | "Cancelled" | "Completed";
  setStatus: React.Dispatch<
    React.SetStateAction<"Requested" | "Pending" | "Cancelled" | "Completed">
  >;
  searchHandler: (searchInput: string) => void;
};

const CustomizationTabHeader: React.FC<customizeHeaderType> = (props) => {
  // props
  const { refreshBtnHandler, searchHandler, countData, status, setStatus } =
    props;

  // ==================== Search Functionality =============================
  const [openSearchUnit, setOpenSearchUnit] = useState(false);

  const inputRef = useRef<null | any>(null);

  // search when enter key press
  const keyChangeHandler = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      searchHandler(inputRef.current.value);
      setOpenSearchUnit(false);
      inputRef.current == "";
    }
  };

  const statusLc = createListCollection({
    items: [
      { label: "Pending", value: "Pending" },
      { label: "Completed", value: "Completed" },
      { label: "Requested", value: "Requested" },
      { label: "Cancelled", value: "Cancelled" },
    ],
  });
  return (
    <HStack w="full" justify="space-between" overflowX="auto">
      <HStack>
        <Tooltip content="Refresh" showArrow>
          <Button
            size="xs"
            outline="none"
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
          onInteractOutside={() => {
            setOpenSearchUnit(false);
          }}
        >
          <PopoverTrigger asChild>
            <Button
              size="xs"
              outline="none"
              variant="outline"
              borderRadius="5px"
              onClick={() => {
                setOpenSearchUnit(true);
              }}
            >
              <IoSearch />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="crmApp">
            <PopoverArrow />
            <PopoverBody p={2}>
              <HStack gap="2">
                <Input
                  size="sm"
                  ref={inputRef}
                  placeholder="Search"
                  onKeyDown={keyChangeHandler}
                />
                <Button
                  size="xs"
                  outline="none"
                  borderRadius="5px"
                  variant="outline"
                  onClick={() => {
                    searchHandler(inputRef.current.value);
                    setOpenSearchUnit(false);
                    inputRef.current == "";
                  }}
                >
                  <LuCircleArrowRight />
                </Button>
              </HStack>
            </PopoverBody>
          </PopoverContent>
        </PopoverRoot>
        <Select.Root
          collection={statusLc}
          size="xs"
          width="150px"
          value={[status]}
          // @ts-ignore
          onValueChange={(e) => setStatus(e.value[0])}
        >
          <Select.HiddenSelect />
          <Select.Control>
            <Select.Trigger>
              <Select.ValueText placeholder="SelectStatus" />
            </Select.Trigger>
            <Select.IndicatorGroup>
              <Select.Indicator />
            </Select.IndicatorGroup>
          </Select.Control>
          <Portal>
            <Select.Positioner>
              <Select.Content width="150px">
                {statusLc.items.map((framework) => (
                  <Select.Item item={framework} key={framework.value}>
                    {framework.label}
                    <Select.ItemIndicator />
                  </Select.Item>
                ))}
              </Select.Content>
            </Select.Positioner>
          </Portal>
        </Select.Root>
      </HStack>

      <HStack>
        <Badge
          size="sm"
          colorPalette={status == "Pending" ? "orange" : "green"}
        >
          Total {status} - {countData}
        </Badge>
      </HStack>
    </HStack>
  );
};
export default CustomizationTabHeader;
