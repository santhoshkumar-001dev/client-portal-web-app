import { showErrorToast } from "@/utils/HelperFunctions";
import {
  Button,
  CloseButton,
  DialogActionTrigger,
  DialogBackdrop,
  DialogBody,
  DialogCloseTrigger,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogPositioner,
  DialogRoot,
  DialogTitle,
  FieldErrorText,
  FieldLabel,
  FieldRequiredIndicator,
  FieldRoot,
  Portal,
  Textarea,
} from "@chakra-ui/react";
import axios from "axios";
import { useRef, useState, type Dispatch, type SetStateAction } from "react";
import toast from "react-hot-toast";

const MailModal = ({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
}) => {
  const [loading, setLoading] = useState(false);
  const [invalid, setInvalid] = useState(false);

  const messageRef = useRef<HTMLTextAreaElement | null>(null);
  // const subjectRef = useRef<HTMLInputElement | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    try {
      e.preventDefault();
      // const subject = subjectRef?.current?.value
      const message = messageRef?.current?.value;

      if (message === "") {
        setInvalid(true);
        return;
      } else {
        setInvalid(false);
      }

      setLoading(true);
      const endPoint = `${
        import.meta.env.VITE_API_URL
      }/api/customer-app/details/send-mail`;
      const { data, status } = await axios.post(endPoint, {
        bookingToken: "",
        message,
      });

      /******TESTING*****/
      // Fake/mock response
      // const mockResponse = {
      //     data: {
      //         status: 200,
      //         message: "Email sent successfully"
      //     },
      //     status: 200
      // };
      // // Simulate async behavior
      // const { data, status } = await new Promise((resolve) => {
      //     setTimeout(() => resolve(mockResponse), 1000); // simulate network delay
      // });

      console.log("status: ", status);
      console.log("data: ", data);

      if (data.status === 200) {
        // showErrorToast("Email sent successfully");
        toast.success("Email sent successfully!");
        if (messageRef?.current) {
          messageRef.current.value = "";
        }
        // setOpen(false); // Uncomment if you want modal to close on submit
      }
    } catch (error) {
      console.log("error: ", error);
      showErrorToast(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DialogRoot open={open} size={"lg"}>
      <Portal>
        <DialogBackdrop />

        <DialogPositioner>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Mail us: crm@sidharthhousing.in</DialogTitle>
            </DialogHeader>

            <DialogBody>
              {/* <FieldRoot mb="3">
                                <FieldLabel>
                                    Subject
                                    <FieldRequiredIndicator />
                                </FieldLabel>
                                <Input
                                    ref={subjectRef}
                                />
                                <FieldErrorText>Subject is required</FieldErrorText>
                            </FieldRoot> */}
              <FieldRoot invalid={invalid}>
                <FieldLabel>
                  Message
                  <FieldRequiredIndicator />
                </FieldLabel>
                <Textarea
                  size="xl"
                  // autoresize
                  maxH="51h"
                  ref={messageRef}
                  placeholder="Please enter your message"
                  disabled={loading}
                />
                <FieldErrorText>Message is required</FieldErrorText>
              </FieldRoot>
            </DialogBody>

            <DialogFooter mb="1">
              <DialogActionTrigger>
                <Button
                  size="sm"
                  onClick={() => setOpen(false)}
                  bg="red.600"
                  disabled={loading}
                >
                  Cancel
                </Button>
              </DialogActionTrigger>
              <Button
                type="submit"
                bg="green.600"
                size="sm"
                loading={loading}
                loadingText={loading ? "Sending..." : ""}
                onClick={handleSubmit}
              >
                Submit
              </Button>
            </DialogFooter>

            <DialogCloseTrigger asChild>
              <CloseButton size="sm" onClick={() => setOpen(false)} />
            </DialogCloseTrigger>
          </DialogContent>
        </DialogPositioner>
      </Portal>
    </DialogRoot>
  );
};

export default MailModal;
