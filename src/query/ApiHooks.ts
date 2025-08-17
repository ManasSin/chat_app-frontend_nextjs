import {
  fetchSessionMessages,
  fetchSessionStats,
  SessionMessagesResponse,
} from "@/lib/http-api";
import { SessionStats } from "@/lib/types";
import { useQuery, useQueryClient } from "@tanstack/react-query";

export function useSessionStats(sessionId: string) {
  const queryClient = useQueryClient();

  const { data, isLoading, error } = useQuery<SessionStats>({
    queryKey: ["sessionStats", sessionId],
    queryFn: () => fetchSessionStats(sessionId).then((res) => res.stats),
    staleTime: 5000,
  });

  const updateStats = (newStats: SessionStats) => {
    queryClient.setQueryData(["sessionStats", sessionId], newStats);
  };

  return { stats: data, isLoading, error, updateStats };
}

export function useSessionMessages(sessionId: string) {
  const { data, isLoading, error } = useQuery<SessionMessagesResponse>({
    queryKey: ["sessionMessages", sessionId],
    queryFn: () => fetchSessionMessages(sessionId),
  });

  return { messages: data, isLoading, error };
}
