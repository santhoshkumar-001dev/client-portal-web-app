import { useState } from "react";
import {
  Box,
  Input,
  IconButton,
  HStack,
  Text,
  VStack,
  Spinner,
} from "@chakra-ui/react";
import { LuFile, LuMessagesSquare, LuSend, LuX } from "react-icons/lu";
import { MdAttachFile } from "react-icons/md";

import { EmptyState } from "@/components/ui/empty-state";
import { CustomerPortalService } from "@/services/allservices.service";
import { showErrorToast } from "@/utils/HelperFunctions";
import type {
  CustomerTicketDetailResponse,
  CustomerTicketMessage,
} from "@/types/alltypes.types";

const TicketChat = ({
  ticketData,
}: {
  ticketData: CustomerTicketDetailResponse;
}) => {
  const [messages, setMessages] = useState<CustomerTicketMessage[]>(
    ticketData.messages ?? [],
  );
  const [input, setInput] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [btnLoading, setBtnLoading] = useState(false);

  const refreshMessages = async () => {
    try {
      const response = await CustomerPortalService.getCustomerTicketDetail(
        ticketData.id,
      );

      setMessages(response.messages ?? []);
    } catch (error) {
      showErrorToast(error);
    }
  };

  const onSend = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const body = input.trim();

    if (!body && files.length === 0) return;

    setBtnLoading(true);

    try {
      await CustomerPortalService.replyCustomerTicket(ticketData.id, {
        body,
        files,
      });

      setInput("");
      setFiles([]);

      await refreshMessages();
    } catch (error) {
      showErrorToast(error);
    } finally {
      setBtnLoading(false);
    }
  };

  return (
    <Box flex={1} w="100%" display="flex" minH={0}>
      <Box
        w="full"
        bg="#f6f6f7"
        _dark={{ bg: "gray.800" }}
        p={2}
        display="flex"
        flexDir="column"
        rounded="xl"
        minH={0}
      >
        <Box
          minH="300px"
          maxH="70vh"
          flex={1}
          overflowY="auto"
          display="flex"
          flexDir="column"
          py={4}
          gap={3}
        >
          {messages.length > 0 ? (
            messages.map((message) => (
              <Box
                key={message.id}
                alignSelf={message.isMine ? "flex-end" : "flex-start"}
                maxW="85%"
                bg={message.isMine ? "green.100" : "white"}
                _dark={{
                  bg: message.isMine ? "green.900" : "gray.700",
                }}
                p={3}
                rounded="lg"
              >
                <Text fontSize="xs" color="gray.500" mb={1}>
                  {message.senderName}
                </Text>

                {message.body && (
                  <Text fontSize="sm" whiteSpace="pre-wrap">
                    {message.body}
                  </Text>
                )}

                {message.attachments?.map((file, index) => (
                  <Text key={`${file.fileName}-${index}`} fontSize="xs" mt={2}>
                    {file.url ? (
                      <a
                        href={file.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {file.fileName}
                      </a>
                    ) : (
                      file.fileName
                    )}
                  </Text>
                ))}

                <Text fontSize="xs" color="gray.500" mt={2}>
                  {new Date(message.createdAt).toLocaleString()}
                </Text>
              </Box>
            ))
          ) : (
            <EmptyState
              icon={<LuMessagesSquare size={40} />}
              size="lg"
              w="100%"
              color="gray.400"
              title="No messages yet"
              description="Send a message to start the conversation."
            />
          )}
        </Box>

        <VStack
          w="full"
          bg="white"
          _dark={{ bg: "gray.900" }}
          rounded="xl"
          p={2}
          gap={2}
          align="stretch"
        >
          {files.length > 0 && (
            <HStack overflowX="auto" flexWrap="wrap">
              {files.map((file, index) => (
                <HStack
                  key={`${file.name}-${index}`}
                  bg="gray.100"
                  _dark={{ bg: "gray.700" }}
                  rounded="md"
                  p={2}
                  maxW="full"
                >
                  <LuFile />
                  <Text fontSize="xs" truncate maxW="150px">
                    {file.name}
                  </Text>
                  <IconButton
                    aria-label={`Remove ${file.name}`}
                    size="xs"
                    variant="ghost"
                    onClick={() =>
                      setFiles((previous) =>
                        previous.filter((_, fileIndex) => fileIndex !== index),
                      )
                    }
                  >
                    <LuX />
                  </IconButton>
                </HStack>
              ))}
            </HStack>
          )}

          <HStack asChild gap={2} w="full">
            <form onSubmit={onSend}>
              <Input
                type="file"
                multiple
                display="none"
                id="ticket-chat-files"
                accept="application/pdf,application/msword,image/*"
                onChange={(event) => {
                  const selected = Array.from(event.target.files ?? []);
                  setFiles((previous) =>
                    [...previous, ...selected].slice(0, 5),
                  );
                  event.target.value = "";
                }}
              />

              <IconButton
                aria-label="Upload files"
                rounded="lg"
                variant="outline"
                asChild
              >
                <label htmlFor="ticket-chat-files">
                  <MdAttachFile />
                </label>
              </IconButton>

              <Input
                id="chatInput"
                w="100%"
                type="text"
                p={4}
                variant="outline"
                value={input}
                placeholder="Write a message..."
                onChange={(event) => setInput(event.target.value)}
              />

              <IconButton
                aria-label="Send message"
                rounded="lg"
                variant="solid"
                colorPalette="green"
                type="submit"
                disabled={btnLoading || (!input.trim() && files.length === 0)}
              >
                {btnLoading ? <Spinner /> : <LuSend />}
              </IconButton>
            </form>
          </HStack>
        </VStack>
      </Box>
    </Box>
  );
};

export default TicketChat;
