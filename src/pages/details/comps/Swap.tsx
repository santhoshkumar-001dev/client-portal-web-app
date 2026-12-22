
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { useBookingData } from "@/hooks/BookingDataProvider";
import { CustomerPortalService } from "@/services/allservices.service";
import { HStack, Text, Textarea, VStack } from "@chakra-ui/react";
import { useState } from "react";
import toast from "react-hot-toast";
import { showErrorToast } from "@/utils/HelperFunctions";
import BtnLoader from "@/components/BtnLoader";

interface SwapProps {
  modelCloseHandler: () => void;
}

const Swap = ({ modelCloseHandler }: SwapProps) => {
  const { selectedBookingId } = useBookingData();

  const [remarks, setRemarks] = useState("");
  const [loading, setLoading] = useState(false);

  const submitBtnHandler = async () => {
    if (!remarks.trim()) {
      toast.error("Please fill your remarks");
      return;
    }

    if (!selectedBookingId) {
      toast.error("Please select a booking.");
      return;
    }

    try {
      setLoading(true);

      await CustomerPortalService.createCustomerRequest(selectedBookingId, {
        type: "FLAT_SWAP",
        reason: remarks.trim(),
      });

      toast.success("Flat swap requested successfully!");
      setRemarks("");
      modelCloseHandler();
    } catch (error) {
      console.error("Flat swap request failed:", error);
      showErrorToast(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <VStack p="6" pt="3" pb="3" gap="4">
      <Field
        label={
          <Text fontWeight="400" _dark={{ color: "gray.400" }}>
            Remarks
          </Text>
        }
        required
      >
        <Textarea
          name="remarks"
          value={remarks}
          onChange={(e) => setRemarks(e.target.value)}
          placeholder="Please enter your remarks"
          focusRing="inside"
          focusRingColor="green.400"
          borderRadius="md"
          disabled={loading}
        />
      </Field>

      <HStack justify="end" w="full" pt="0">
        <Button
          size={{ base: "xs", sm: "sm" }}
          borderRadius="md"
          color="white"
          p="3"
          bgColor="green.600"
          _dark={{ fontWeight: "400" }}
          outline="none"
          onClick={submitBtnHandler}
          disabled={loading || !selectedBookingId}
        >
          {loading && <BtnLoader />}
          {loading ? "Submitting..." : "Submit"}
        </Button>
      </HStack>
    </VStack>
  );
};

export default Swap;
