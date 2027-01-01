
import { apiFetch as fetch } from "../lib/api";
import API_BASE_URL from "../lib/api";

const getHeaders = () => {
  const token = localStorage.getItem("token");

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
};

// Fetch notifications with filters and pagination
export const fetchNotifications = async ({
  filter = "all",
  page = 1,
  limit = 10,
} = {}) => {
  try {
    const params = new URLSearchParams({
      filter,
      page: String(page),
      limit: String(limit),
    });

    const response = await fetch(
      `${API_BASE_URL}/api/notifications?${params.toString()}`,
      {
        headers: getHeaders(),
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch notifications");
    }

    return {
      notifications: await response.json(),
      totalCount: Number(response.headers.get("X-Total-Count") || 0),
      currentPage: Number(response.headers.get("X-Page") || page),
      totalPages: Number(response.headers.get("X-Pages") || 0),
    };
  } catch (error) {
    console.error("Fetch Notifications Error:", error);
    throw error;
  }
};

// Fetch unread notification count
export const fetchUnreadCount = async () => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/api/notifications/unread-count`,
      {
        headers: getHeaders(),
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch unread notification count");
    }

    const data = await response.json();

    // Support common API response shapes
    return Number(
      data.unreadCount ??
      data.count ??
      data.unread ??
      0
    );
  } catch (error) {
    console.error("Fetch Unread Count Error:", error);
    throw error;
  }
};

// Mark one notification as read
export const markAsReadApi = async (id) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/api/notifications/${id}/read`,
      {
        method: "PATCH",
        headers: getHeaders(),
      }
    );

    if (!response.ok) {
      throw new Error("Failed to mark notification as read");
    }

    return await response.json();
  } catch (error) {
    console.error("Mark Read Error:", error);
    throw error;
  }
};

// Mark all notifications as read
export const markAllAsReadApi = async () => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/api/notifications/read-all`,
      {
        method: "PATCH",
        headers: getHeaders(),
      }
    );

    if (!response.ok) {
      throw new Error("Failed to mark all as read");
    }

    return await response.json();
  } catch (error) {
    console.error("Mark All Read Error:", error);
    throw error;
  }
};

// Clear all notifications
export const clearAllNotificationsApi = async () => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/api/notifications/clear`,
      {
        method: "DELETE",
        headers: getHeaders(),
      }
    );

    if (!response.ok) {
      throw new Error("Failed to clear notifications");
    }

    return await response.json();
  } catch (error) {
    console.error("Clear Notifications Error:", error);
    throw error;
  }
};
