import { EmptyState, VStack } from "@chakra-ui/react";
import { LuDatabase } from "react-icons/lu";

const RevisitEmpty = () => {
  return (
    <EmptyState.Root size={"lg"}>
      <EmptyState.Content>
        <EmptyState.Indicator>
          <LuDatabase />
        </EmptyState.Indicator>
        <VStack textAlign="center">
          <EmptyState.Title>No Visits Recorded Yet</EmptyState.Title>
          <EmptyState.Description>
            To schedule a visit, please click on the "Request Visit" button and
            fill out the necessary details. We look forward to assisting you!
          </EmptyState.Description>
        </VStack>
        {/* <ButtonGroup>
          <Button>Create token</Button>
          <Button variant="outline">Import</Button>
        </ButtonGroup> */}
      </EmptyState.Content>
    </EmptyState.Root>
  );
};

export default RevisitEmpty;
