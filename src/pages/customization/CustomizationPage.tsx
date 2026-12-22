import { useAuth } from "@/hooks/AuthProvider";
import { useBookingData } from "@/hooks/BookingDataProvider";
import { customerPortalAxiosInstance } from "@/lib/axios/crmAxiosInstance";
import { showErrorToast } from "@/utils/HelperFunctions";
import {
  Box,
  Button,
  Dialog,
  HStack,
  Text,
  Portal,
  CloseButton,
  Field,
  Textarea,
  // Icon,
  VStack,
  List,
  Loader,
  Center,
} from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
// import { LuBadgeX } from "react-icons/lu";
import type { CusRowType } from "./utils/types";
import { PageLoader } from "@/components/PageLoader";
import CustomizationDetails from "./CustomizationDetails";

const CustomizationPage = () => {
  const { userBookingData } = useBookingData();
  const { user } = useAuth();

  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);
  const [customizationData, setCustomizationData] = useState<null | CusRowType>(
    null
  );

  const getData = async () => {
    try {
      setLoading(true);
      const response = await customerPortalAxiosInstance.get(
        `customization/${user?.bookingToken}`
      );
      // console.log(response);
      setCustomizationData(response.data.data[0]);
    } catch (err) {
      console.log(err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userBookingData?.isCustomizationFeasibilityChecked) {
      getData();
    } else {
      setLoading(false);
    }
  }, [getData]);

  if (loading) {
    return (
      <Box h={"60vh"}>
        <PageLoader />
      </Box>
    );
  }
  if (error) {
    return (
      <Box h={"60vh"}>
        <Center>Sorry, Something Went Wrong!</Center>
      </Box>
    );
  }
  return (
    <Box w={"full"} h={"fit"}>
      {customizationData ? (
        <CustomizationDetails data={customizationData} />
      ) : (
        <CustomizationChoosePage setCustomizationData={setCustomizationData} />
      )}
    </Box>
  );
};

const CustomizationChoosePage = ({
  setCustomizationData,
}: {
  setCustomizationData: React.Dispatch<React.SetStateAction<CusRowType | null>>;
}) => {
  // const { user } = useAuth();
  const { userBookingData } = useBookingData();

  // const [btnLoading, setBtnLoading] = useState<boolean>(false);
  // const onNoClicked = async () => {
  //   const dataToSend = {
  //     bookingToken: user?.bookingToken,
  //     needCustomization: true,
  //   };
  //   try {
  //     setBtnLoading(true);

  //     const response = await customerPortalAxiosInstance.post(
  //       "/customization/create-customization-request",
  //       dataToSend
  //     );

  //     console.log(response);

  //     if (response.status == 200) {
  //       updateBookingData(response.data.bookingData);
  //       toast.success("Response Sent Successfully");
  //     }
  //   } catch (err) {
  //     showErrorToast(err);
  //   } finally {
  //     setBtnLoading(false);
  //   }
  // };
  return (
    <Box
      className="customization-banner"
      h={"80vh"}
      w={"full"}
      rounded={"lg"}
      display={"flex"}
      justifyContent={"center"}
      alignItems={"center"}
      p={5}
    >
      <Box
        backdropFilter="blur(5px)"
        height={"full"}
        bg={"black/20"}
        border={"2px solid #ccc"}
        w={"fit"}
        h={"fit"}
        rounded={"2xl"}
        p={10}
        display={"flex"}
        flexDir={"column"}
        justifyContent={"center"}
        alignItems={"center"}
      >
        {!userBookingData?.isCustomizationFeasibilityChecked && (
          <VStack>
            <Text
              fontSize={32}
              fontWeight={600}
              mb={2}
              color={"white"}
              textAlign={"center"}
            >
              Would You Like to Customize Your Flat?
            </Text>
            <HStack>
              <ConfirmPopUp setCustomizationData={setCustomizationData} />
              {/* <Button
                colorPalette={"red"}
                size={"sm"}
                px={6}
                onClick={onNoClicked}
              >
                {btnLoading ? <Loader /> : "No"}
              </Button> */}
            </HStack>
          </VStack>
        )}
        {/* {userBookingData?.customizationStatus == "Cancelled" && (
          <VStack gap={4} textTransform={"capitalize"} textAlign={"center"}>
            <Box rounded={"full"} p={2} bg={"white"}>
              <Icon
                as={LuBadgeX}
                color={"orange.500"}
                fontSize={{ base: 40, md: 60, lg: 100 }}
              />
            </Box>
            <Text fontSize={20} fontWeight={500} color={"white"}>
              Your Response have been noted, Thankyou!
            </Text>
          </VStack>
        )} */}
      </Box>
    </Box>
  );
};

const ConfirmPopUp = ({
  setCustomizationData,
}: {
  setCustomizationData: React.Dispatch<React.SetStateAction<CusRowType | null>>;
}) => {
  const { user } = useAuth();
  const { updateBookingData } = useBookingData();
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState<string>("");
  const [btnLoading, setBtnLoading] = useState<boolean>(false);

  const onSubmit = async () => {
    if (message.length < 10) {
      toast.error("Please Enter an valid Message");
      return;
    }

    const dataToSend = {
      message: message,
      bookingToken: user?.bookingToken,
      needCustomization: true,
    };
    try {
      setBtnLoading(true);

      const response = await customerPortalAxiosInstance.post(
        "/customization/create-customization-request",
        dataToSend
      );

      console.log(response);

      if (response.status == 200) {
        toast.success("Request Sent Successfully");
        setOpen(false);
        updateBookingData(response.data.bookingData);
        setCustomizationData(response.data.customizationData);
        setMessage("");
      }
    } catch (err) {
      showErrorToast(err);
    } finally {
      setBtnLoading(false);
    }
  };

  return (
    <Dialog.Root lazyMount open={open} onOpenChange={(e) => setOpen(e.open)}>
      <Dialog.Trigger asChild>
        <Button colorPalette={"white"} size={"sm"} px={6}>
          Proceed!
        </Button>
      </Dialog.Trigger>
      <Portal>
        <Dialog.Backdrop backdropFilter="blur(2px)" />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title>Customization</Dialog.Title>
            </Dialog.Header>
            <Dialog.Body>
              <VStack>
                <Box
                  border={"2px solid"}
                  borderColor={"yellow.600"}
                  bg="yellow.50"
                  _dark={{ bg: "yellow.900", borderColor: "yellow.600" }}
                  p={2}
                  rounded={"md"}
                  display={"flex"}
                  flexDir={"row"}
                >
                  {/* <Icon as={LuInfo} size={"sm"} mr={2} /> */}
                  <List.Root
                    as="ol"
                    ml={4}
                    textTransform={"capitalize"}
                    color={"gray.600"}
                    _dark={{
                      color: "gray.400",
                    }}
                    fontWeight={500}
                    fontSize={"xs"}
                  >
                    <List.Item>
                      after reviewing your request, our team will contact you
                      for your confirmation
                    </List.Item>
                    <List.Item>
                      You have to make an Initial payment Rs.20000 Before
                      confirmation,in which rs.5000 is non refundable.
                    </List.Item>
                    <List.Item>
                      after that you will get the Cost quatation from our team.
                    </List.Item>
                  </List.Root>
                </Box>
                <Field.Root required>
                  <Field.Label>
                    Request Message <Field.RequiredIndicator />
                  </Field.Label>
                  <Textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Your Message..."
                    variant="subtle"
                  />
                  <Field.HelperText>Max 500 characters.</Field.HelperText>
                </Field.Root>
              </VStack>
            </Dialog.Body>
            <Dialog.Footer>
              <Dialog.ActionTrigger asChild>
                <Button variant="outline" size={"xs"}>
                  Cancel
                </Button>
              </Dialog.ActionTrigger>
              <Button colorPalette={"green"} size={"xs"} onClick={onSubmit}>
                {btnLoading ? <Loader /> : "Send Request"}
              </Button>
            </Dialog.Footer>
            <Dialog.CloseTrigger asChild>
              <CloseButton size="sm" />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
};

export default CustomizationPage;
