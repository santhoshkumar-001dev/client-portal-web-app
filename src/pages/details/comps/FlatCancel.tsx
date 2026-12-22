
import BtnLoader from "@/components/BtnLoader";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { useBookingData } from "@/hooks/BookingDataProvider";
import { CustomerPortalService } from "@/services/allservices.service";
import { showErrorToast } from "@/utils/HelperFunctions";
import { HStack, Text, Textarea, VStack } from "@chakra-ui/react";
import { useState } from "react";
import toast from "react-hot-toast";

interface FlatCancelProps {
  modelCloseHandler: () => void;
}

const FlatCancel: React.FC<FlatCancelProps> = ({ modelCloseHandler }) => {
  const { selectedBookingId } = useBookingData();

  const [remarks, setRemarks] = useState("");
  const [loading, setLoading] = useState(false);

  const cancelBtnHandler = async () => {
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
        type: "FLAT_CANCEL",
        reason: remarks.trim(),
      });

      toast.success("Flat cancellation requested successfully!");

      setRemarks("");
      modelCloseHandler();
    } catch (error) {
      console.error("Flat cancellation request failed:", error);
      showErrorToast(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <VStack px="6" py="3" gap="4">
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
          borderRadius="md"
          focusRing="inside"
          placeholder="Please enter your remarks"
          focusRingColor="green.400"
          disabled={loading}
        />
      </Field>

      <HStack justify="end" w="full">
        <Button
          p="3"
          outline="none"
          borderRadius="md"
          bgColor="green.600"
          _dark={{ fontWeight: "400" }}
          onClick={cancelBtnHandler}
          disabled={loading || !selectedBookingId}
          size={{ base: "xs", sm: "sm" }}
        >
          {loading && <BtnLoader />}
          {loading ? "Submitting..." : "Submit"}
        </Button>
      </HStack>
    </VStack>
  );
};

export default FlatCancel;
