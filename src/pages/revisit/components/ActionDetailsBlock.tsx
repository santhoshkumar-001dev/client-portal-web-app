import { VStack, Separator, Blockquote, Text } from "@chakra-ui/react";

const ActionDetailsBlock = ({
  title,
  message,
  by,
  separator = false,
}: {
  title: string;
  message: string;
  by: string;
  separator?: boolean;
}) => {
  return (
    <VStack alignItems={"start"} gap={2} w={"full"}>
      {separator && <Separator orientation={"horizontal"} w={"full"} />}
      <Text fontWeight={600} fontSize={"sm"}>
        {title}
      </Text>
      <Blockquote.Root colorPalette={"gray"}>
        <Blockquote.Content fontSize={"sm"}>{message}</Blockquote.Content>
        <Blockquote.Caption>
          — <cite>{by}</cite>
        </Blockquote.Caption>
      </Blockquote.Root>
    </VStack>
  );
};

export default ActionDetailsBlock;
