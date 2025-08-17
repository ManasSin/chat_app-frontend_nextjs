import axios from "axios";
import { Message } from "./types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

export interface SessionStatsResponse {
  session_id: string;
  stats: {
    total_messages: number;
    total_words: number;
    questions_asked: number;
    avg_message_length: number;
    total_positive_messages: number;
    total_negative_messages: number;
    total_neutral_messages: number;
  };
}

export interface SessionMessagesResponse {
  messages: Message[];
  total: number;
  page: number;
  size: number;
}

export const fetchSessionStats = async (
  sessionId: string
): Promise<SessionStatsResponse> => {
  try {
    // console.log(`Fetching session stats for session: ${sessionId}`);
    const response = await apiClient.get<SessionStatsResponse>(
      `/session/${sessionId}/stats`
    );
    // console.log("Session stats response:", response.data);
    return response.data;
  } catch (error) {
    console.error("Failed to fetch session stats:", error);
    throw new Error("Failed to fetch session statistics");
  }
};

export const fetchSessionMessages = async (
  sessionId: string,
  page: number = 1,
  size: number = 50
): Promise<SessionMessagesResponse> => {
  try {
    const response = await apiClient.get<SessionMessagesResponse>(
      `/session/${sessionId}/messages?page=${page}&size=${size}`
    );
    return response.data;
  } catch (error) {
    console.error("Failed to fetch session messages:", error);
    throw new Error("Failed to fetch session messages");
  }
};

export const refreshSessionData = async (sessionId: string) => {
  try {
    const [stats, messages] = await Promise.all([
      fetchSessionStats(sessionId),
      fetchSessionMessages(sessionId, 1, 100),
    ]);

    return { stats, messages };
  } catch (error) {
    console.error("Failed to refresh session data:", error);
    throw error;
  }
};

export const handleApiError = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    if (error.response?.status === 422) {
      return "Invalid session ID or request parameters";
    }
    if (error.response?.status === 404) {
      return "Session not found";
    }
    if (error.response?.status && error.response.status >= 500) {
      return "Server error. Please try again later.";
    }
    return (
      error.response?.data?.detail || "An error occurred while fetching data"
    );
  }
  return "An unexpected error occurred";
};
