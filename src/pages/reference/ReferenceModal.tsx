import { useBookingData } from "@/hooks/BookingDataProvider";
import { CustomerPortalService } from "@/services/allservices.service";
import {
  Badge,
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
  Input,
  NativeSelectField,
  NativeSelectRoot,
  Portal,
  Stack,
} from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

interface ReferenceFormData {
  name: string;
  phone: string;
  email: string;
  projectId: string;
  remarks: string;
}

interface ProjectOption {
  id: string;
  name: string;
}

interface ReferenceModalProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  refresh: () => void;
}

const initialFormData: ReferenceFormData = {
  name: "",
  phone: "",
  email: "",
  projectId: "",
  remarks: "",
};

const ReferenceModal: React.FC<ReferenceModalProps> = ({
  open,
  setOpen,
  refresh,
}) => {
  const { selectedBookingId } = useBookingData();

  const [formData, setFormData] = useState<ReferenceFormData>(initialFormData);
  const [projects, setProjects] = useState<ProjectOption[]>([]);
  const [loading, setLoading] = useState(false);
  const [projectsLoading, setProjectsLoading] = useState(false);

  const [errors, setErrors] = useState<
    Partial<Record<keyof ReferenceFormData, string>>
  >({});

  useEffect(() => {
    if (!open) {
      setFormData(initialFormData);
      setErrors({});
      return;
    }

    const fetchProjects = async () => {
      setProjectsLoading(true);

      try {
        // Replace this with your actual projects service method.
        // Expected response: [{ id: string, name: string }]
        const response = await CustomerPortalService.getProjects();
        setProjects(response);
      } catch (error) {
        console.error("Failed to fetch projects:", error);
        toast.error("Unable to load projects.");
      } finally {
        setProjectsLoading(false);
      }
    };

    fetchProjects();
  }, [open]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors: Partial<Record<keyof ReferenceFormData, string>> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required.";
    }

    const phone = formData.phone.replace(/\D/g, "").slice(-10);

    if (!phone) {
      newErrors.phone = "Phone number is required.";
    } else if (!/^[6-9]\d{9}$/.test(phone)) {
      newErrors.phone = "Enter a valid 10-digit phone number.";
    }

    if (
      formData.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!formData.projectId) {
      newErrors.projectId = "Please select a project.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleClose = () => {
    if (loading) return;

    setFormData(initialFormData);
    setErrors({});
    setOpen(false);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) return;

    if (!selectedBookingId) {
      toast.error("Please select a booking before adding a reference.");
      return;
    }

    setLoading(true);

    try {
      const payload = {
        name: formData.name.trim(),
        phone: formData.phone.replace(/\D/g, "").slice(-10),
        email: formData.email.trim() || undefined,
        projectId: formData.projectId,
        remarks: formData.remarks.trim() || undefined,
      };

      await CustomerPortalService.createCustomerReferral(
        selectedBookingId,
        payload,
      );

      toast.success("Reference added successfully.");

      setFormData(initialFormData);
      setErrors({});
      setOpen(false);

      refresh();
    } catch (error: any) {
      console.error("Failed to create reference:", error);

      const message =
        error?.response?.data?.message ||
        error?.message ||
        "Unable to add reference. Please try again.";

      toast.error(Array.isArray(message) ? message.join(", ") : message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DialogRoot
      open={open}
      onOpenChange={({ open: isOpen }) => {
        if (!isOpen) handleClose();
      }}
      size="md"
    >
      <Portal>
        <DialogBackdrop />

        <DialogPositioner>
          <DialogContent
            as="form"
            id="reference-form"
            onSubmit={handleSubmit}
            mx={2}
          >
            <DialogHeader>
              <DialogTitle>Add Reference</DialogTitle>
            </DialogHeader>

            <DialogBody>
              <Stack gap="5" maxW="sm" css={{ "--field-label-width": "96px" }}>
                <FieldRoot
                  orientation={{ base: "vertical", md: "horizontal" }}
                  required
                  invalid={!!errors.name}
                >
                  <FieldLabel>
                    Name <FieldRequiredIndicator />
                  </FieldLabel>

                  <Stack flex="1" gap={1}>
                    <Input
                      py={2}
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Please enter the referee name"
                      disabled={loading}
                    />
                    {errors.name && (
                      <FieldErrorText>{errors.name}</FieldErrorText>
                    )}
                  </Stack>
                </FieldRoot>

                <FieldRoot
                  orientation={{ base: "vertical", md: "horizontal" }}
                  required
                  invalid={!!errors.phone}
                >
                  <FieldLabel>
                    Phone <FieldRequiredIndicator />
                  </FieldLabel>

                  <Stack flex="1" gap={1}>
                    <Input
                      py={2}
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="10-digit phone number"
                      disabled={loading}
                      maxLength={15}
                    />
                    {errors.phone && (
                      <FieldErrorText>{errors.phone}</FieldErrorText>
                    )}
                  </Stack>
                </FieldRoot>

                <FieldRoot
                  orientation={{ base: "vertical", md: "horizontal" }}
                  invalid={!!errors.email}
                >
                  <FieldLabel>
                    Email
                    <Badge size="xs" variant="surface">
                      Optional
                    </Badge>
                  </FieldLabel>

                  <Stack flex="1" gap={1}>
                    <Input
                      py={2}
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="me@example.com"
                      disabled={loading}
                    />
                    {errors.email && (
                      <FieldErrorText>{errors.email}</FieldErrorText>
                    )}
                  </Stack>
                </FieldRoot>

                <FieldRoot
                  orientation={{ base: "vertical", md: "horizontal" }}
                  required
                  invalid={!!errors.projectId}
                >
                  <FieldLabel>
                    Project <FieldRequiredIndicator />
                  </FieldLabel>

                  <Stack flex="1" gap={1}>
                    <NativeSelectRoot disabled={loading || projectsLoading}>
                      <NativeSelectField
                        name="projectId"
                        value={formData.projectId}
                        onChange={handleChange}
                      >
                        <option value="">
                          {projectsLoading
                            ? "Loading projects..."
                            : "Select Project"}
                        </option>

                        {projects.map((project) => (
                          <option key={project.id} value={project.id}>
                            {project.name}
                          </option>
                        ))}
                      </NativeSelectField>
                    </NativeSelectRoot>

                    {errors.projectId && (
                      <FieldErrorText>{errors.projectId}</FieldErrorText>
                    )}
                  </Stack>
                </FieldRoot>

                <FieldRoot orientation={{ base: "vertical", md: "horizontal" }}>
                  <FieldLabel>
                    Remarks
                    <Badge size="xs" variant="surface">
                      Optional
                    </Badge>
                  </FieldLabel>

                  <Input
                    py={2}
                    name="remarks"
                    value={formData.remarks}
                    onChange={handleChange}
                    placeholder="Please enter the remarks"
                    disabled={loading}
                    maxLength={1000}
                  />
                </FieldRoot>
              </Stack>
            </DialogBody>

            <DialogFooter pb="5">
              <DialogActionTrigger>
                <Button
                  type="button"
                  onClick={handleClose}
                  bg="red.600"
                  size="sm"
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
                disabled={projectsLoading || !selectedBookingId}
              >
                Submit
              </Button>
            </DialogFooter>

            <DialogCloseTrigger asChild>
              <CloseButton size="sm" onClick={handleClose} disabled={loading} />
            </DialogCloseTrigger>
          </DialogContent>
        </DialogPositioner>
      </Portal>
    </DialogRoot>
  );
};

export default ReferenceModal;
