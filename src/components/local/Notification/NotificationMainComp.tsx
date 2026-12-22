
import { useState } from "react";

import {
  Badge,
  Card,
  Circle,
  Float,
  HStack,
  Icon,
  IconButton,
  Popover,
  Portal,
  Spinner,
  Stack,
  Text,
} from "@chakra-ui/react";

import { useMutation, useQuery, useQueryClient } from "react-query";
import toast from "react-hot-toast";

import { FaRegBell } from "react-icons/fa";
import { IoIosWarning } from "react-icons/io";

import { Button } from "@/components/ui/button";
import { CustomerPortalService } from "@/services/allservices.service";
import type { NotificationType } from "@/types/alltypes.types";

// ============================================
// Query Keys
// ============================================

const notificationKeys = {
  all: ["customer-notifications"],
  list: (page: number, pageSize: number) => [
    "customer-notifications",
    page,
    pageSize,
  ],
  unread: ["customer-notifications-unread"],
};

// ============================================
// Main Notification Component
// ============================================

const NotificationMainComp = () => {
  const [open, setOpen] = useState(false);

  // Fetch unread notification count
  const {
    data: unreadData,
    isLoading,
    isError,
  } = useQuery(
    notificationKeys.unread,
    () => CustomerPortalService.getUnreadCount(),
    {
      refetchOnWindowFocus: false,
      refetchInterval: 5000,
    },
  );

  const unreadCount = unreadData?.unread ?? 0;

  const closePopover = () => {
    setOpen(false);
  };

  return (
    <Popover.Root
      lazyMount
      unmountOnExit
      open={open}
      onOpenChange={(event) => setOpen(event.open)}
    >
      <Popover.Trigger asChild>
        <IconButton size="sm" variant="ghost" aria-label="Notifications">
          <Float offsetY="1" offsetX="1">
            {isError && (
              <Icon color="red">
                <IoIosWarning />
              </Icon>
            )}

            {isLoading && <Spinner size="xs" color="blue" />}

            {!isLoading && !isError && unreadCount > 0 && (
              <Circle
                size="5"
                bg="red"
                color="white"
                fontSize="11px"
              >
                {unreadCount > 99 ? "99+" : unreadCount}
              </Circle>
            )}
          </Float>

          <FaRegBell />
        </IconButton>
      </Popover.Trigger>

      <Portal>
        <Popover.Positioner>
          <Popover.Content minW={{ base: "360px", md: "400px" }}>
            <Popover.Arrow />

            <Popover.Body>
              <NotificationContent closePopover={closePopover} />
            </Popover.Body>
          </Popover.Content>
        </Popover.Positioner>
      </Portal>
    </Popover.Root>
  );
};

// ============================================
// Notification Content
// ============================================

const NotificationContent = ({
  closePopover,
}: {
  closePopover: () => void;
}) => {
  const queryClient = useQueryClient();

  const [page] = useState(1);
  const pageSize = 20;

  const [confirmRead, setConfirmRead] = useState(false);

  // Fetch notifications
  const {
    data,
    isLoading,
    isError,
  } = useQuery(
    notificationKeys.list(page, pageSize),
    () => CustomerPortalService.getNotifications(page, pageSize),
    {
      refetchOnWindowFocus: false,
      refetchInterval: 5000,
      keepPreviousData: true,
    },
  );

  // Mark all notifications as read
  const markAllMutation = useMutation(
    () => CustomerPortalService.markAllNotificationsRead(),
    {
      onSuccess: async () => {
        await Promise.all([
          queryClient.invalidateQueries(notificationKeys.all),
          queryClient.invalidateQueries(notificationKeys.unread),
        ]);

        toast.success("Notifications marked as read");
        setConfirmRead(false);
        closePopover();
      },
      onError: () => {
        toast.error("Failed to mark notifications as read");
      },
    },
  );

  const notifications = data?.data ?? [];
  const unreadCount = data?.unread ?? 0;

  const handleMarkAllRead = () => {
    markAllMutation.mutate();
  };

  if (isLoading) {
    return (
      <Stack p={4} alignItems="center" justifyContent="center">
        <Spinner color="blue" />
      </Stack>
    );
  }

  if (isError) {
    return (
      <Stack p={4} alignItems="center" justifyContent="center">
        <Text color="red">Error loading notifications</Text>
      </Stack>
    );
  }

  return (
    <Stack gap={3}>
      {/* Header */}
      <HStack
        justifyContent="space-between"
        alignItems="center"
        borderBottomWidth="0.5px"
        pb={2}
      >
        <HStack>
          <Text fontWeight="semibold">Notifications</Text>

          {unreadCount > 0 && (
            <Badge colorPalette="red">
              {unreadCount} unread
            </Badge>
          )}
        </HStack>

        {!confirmRead && unreadCount > 0 && (
          <Button
            onClick={() => setConfirmRead(true)}
            colorPalette="blue"
            variant="ghost"
            size="xs"
          >
            Mark all as read
          </Button>
        )}

        {confirmRead && (
          <HStack>
            <Button
              onClick={handleMarkAllRead}
              loading={markAllMutation.isLoading}
              size="xs"
              variant="ghost"
              colorPalette="green"
            >
              Confirm
            </Button>

            <Button
              disabled={markAllMutation.isLoading}
              onClick={() => setConfirmRead(false)}
              size="xs"
              variant="ghost"
              colorPalette="red"
            >
              Cancel
            </Button>
          </HStack>
        )}
      </HStack>

      {/* Notification List */}
      {notifications.length === 0 ? (
        <Stack p={4} alignItems="center" justifyContent="center">
          <Text color="gray.500">
            No notifications available
          </Text>
        </Stack>
      ) : (
        <Stack maxH="500px" overflowY="auto" gap={2} px={1}>
          {notifications.map((notification) => (
            <NotificationItem
              key={notification.id}
              notification={notification}
              closePopover={closePopover}
            />
          ))}
        </Stack>
      )}

      {/* Pagination information */}
      {data && data.total > 0 && (
        <Text fontSize="xs" color="gray.500" textAlign="center">
          Showing {notifications.length} of {data.total} notifications
        </Text>
      )}
    </Stack>
  );
};

// ============================================
// Individual Notification
// ============================================

const NotificationItem = ({
  notification,
  closePopover,
}: {
  notification: NotificationType;
  closePopover: () => void;
}) => {
  const queryClient = useQueryClient();

  const markReadMutation = useMutation(
    (notificationId: string) =>
      CustomerPortalService.markNotificationRead(notificationId),
    {
      onSuccess: async () => {
        await Promise.all([
          queryClient.invalidateQueries(notificationKeys.all),
          queryClient.invalidateQueries(notificationKeys.unread),
        ]);
      },
      onError: () => {
        toast.error("Failed to update notification");
      },
    },
  );

  const handleClick = async () => {
    if (!notification.isRead) {
      markReadMutation.mutate(notification.id);
    }

    closePopover();

    // Add navigation here if your new API provides a redirectUrl.
  };

  return (
    <Card.Root
      onClick={handleClick}
      size="sm"
      cursor="pointer"
      bg={notification.isRead ? "transparent" : "bg.subtle"}
      borderLeftWidth="3px"
      borderLeftColor={notification.isRead ? "transparent" : "blue.500"}
      _hover={{ bg: "bg.muted" }}
    >
      <Card.Body>
        <Stack gap={2}>
          <HStack justifyContent="space-between" alignItems="center">
            <Text fontSize="sm" fontWeight="semibold">
              {notification.title}
            </Text>

            {!notification.isRead && (
              <Badge colorPalette="blue">
                New
              </Badge>
            )}
          </HStack>

          <Text fontSize="xs" color="fg">
            {notification.message}
          </Text>

          <Text
            fontSize="xs"
            fontStyle="italic"
            color="gray.500"
          >
            {new Date(notification.createdAt).toLocaleString()}
          </Text>
        </Stack>
      </Card.Body>
    </Card.Root>
  );
};

export default NotificationMainComp;