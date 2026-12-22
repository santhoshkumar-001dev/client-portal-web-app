import { Tooltip } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/AuthProvider";
import {
  Box,
  Button,
  ButtonGroup,
  EmptyState,
  Icon,
  IconButton,
  VStack,
} from "@chakra-ui/react";
import type { ReactNode } from "react";
import { BiErrorAlt } from "react-icons/bi";
import { LuMailQuestion } from "react-icons/lu";
// import { RiFileSettingsFill } from "react-icons/ri";
// import { TbLogout2 } from "react-icons/tb";
import { useNavigate } from "react-router-dom";

const ErrorPage = ({
  ErrorIcon,
  title = "Some Error Has Occured!",
  description = "Sorry, we're having some technical issue. Try to refresh the page. sometime it works.",
}: {
  ErrorIcon?: ReactNode;
  title?: string;
  description?: string;
}) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const email = "seyedatheeq.sfhl@gmail.com";
  const subject = encodeURIComponent("Support Request");
  const body = encodeURIComponent(
    `Name:${user?.username}\nUnitNo:${user?.unitNumber} \n\nHi,\n\nI need assistance with my Customer Portal \n\n <======== YOUR MESSAGE ========> \n\nThanks.`,
  );
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${subject}&body=${body}`;

  const CanGOBack = navigate.length > 0;

  return (
    <EmptyState.Root size={"lg"}>
      <EmptyState.Content
        h={"60vh"}
        w={"full"}
        data-state="open"
        _open={{
          animation: "fade-in 300ms ease-out",
        }}
      >
        <EmptyState.Indicator>
          <Icon color={"red.500"}>
            {ErrorIcon ? ErrorIcon : <BiErrorAlt />}
            {/* <RiFileSettingsFill /> */}
          </Icon>
        </EmptyState.Indicator>
        <VStack textAlign="center">
          <EmptyState.Title
            color={"red.500"}
            fontSize={24}
            textTransform={"capitalize"}
          >
            {title}
          </EmptyState.Title>
          <EmptyState.Description>{description}</EmptyState.Description>
        </VStack>

        <ButtonGroup size={"sm"}>
          {CanGOBack && (
            <Button variant="subtle" onClick={() => navigate("/")}>
              Back
            </Button>
          )}

          <Button onClick={() => window.location.reload()}>Refresh</Button>
        </ButtonGroup>
        <Box pos={"absolute"} top={5} right={5}>
          <Tooltip showArrow content="Send Mail" openDelay={100}>
            <IconButton asChild variant="solid" colorPalette={"green"}>
              <a href={gmailUrl} target="_blank" rel="noopener noreferrer">
                <LuMailQuestion />
              </a>
            </IconButton>
          </Tooltip>
        </Box>
      </EmptyState.Content>
    </EmptyState.Root>
  );
};

export default ErrorPage;
