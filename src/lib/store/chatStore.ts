import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { SessionStats, SentimentBreakdown } from "../types";
import { fetchSessionStats } from "../http-api";

interface ChatState {
  stats: SessionStats | null;
  sentimentBreakdown: SentimentBreakdown | null;
  isLoading: boolean;
  error: string | null;

  fetchStats: (sessionId: string) => Promise<void>;
  updateStats: (stats: SessionStats) => void;
  updateSentimentBreakdown: (sentimentBreakdown: SentimentBreakdown) => void;
  addMessageSentiment: (sentiment: "positive" | "negative" | "neutral") => void;
  reset: () => void;
}

export const useChatStore = create<ChatState>()(
  devtools(
    (set, get) => ({
      stats: null,
      sentimentBreakdown: null,
      isLoading: false,
      error: null,

      fetchStats: async (sessionId: string) => {
        set({ isLoading: true, error: null });

        try {
          const response = await fetchSessionStats(sessionId);

          const sentimentBreakdown: SentimentBreakdown = {
            positive: response.stats.total_positive_messages,
            negative: response.stats.total_negative_messages,
            neutral: response.stats.total_neutral_messages,
            total: response.stats.total_messages,
          };

          set({
            stats: response.stats,
            sentimentBreakdown,
            isLoading: false,
            error: null,
          });

          // console.log("Stats fetched and state initialized:", {
          //   stats: response.stats,
          //   sentimentBreakdown,
          // });
        } catch (error) {
          console.error("Failed to fetch stats:", error);
          set({
            error:
              error instanceof Error
                ? error.message
                : "Failed to fetch statistics",
            isLoading: false,
          });
        }
      },

      updateStats: (stats: SessionStats) => {
        const currentSentiment = get().sentimentBreakdown;

        const updatedSentimentBreakdown: SentimentBreakdown = {
          positive: currentSentiment?.positive || 0,
          negative: currentSentiment?.negative || 0,
          neutral: currentSentiment?.neutral || 0,
          total: currentSentiment?.total || 0,
        };

        set({
          stats: stats,
          sentimentBreakdown: updatedSentimentBreakdown,
        });

        // console.log("Stats updated:", {
        //   stats: stats,
        //   sentimentBreakdown: updatedSentimentBreakdown,
        // });
      },

      updateSentimentBreakdown: (sentimentBreakdown: SentimentBreakdown) => {
        set({ sentimentBreakdown });
        // console.log("Sentiment breakdown updated:", sentimentBreakdown);
      },

      addMessageSentiment: (sentiment: "positive" | "negative" | "neutral") => {
        const currentState = get();
        const currentSentiment = currentState.sentimentBreakdown;

        if (currentSentiment) {
          const updatedSentimentBreakdown: SentimentBreakdown = {
            ...currentSentiment,
            [sentiment]: currentSentiment[sentiment] + 1,
            total: currentSentiment.total + 1,
          };

          set({ sentimentBreakdown: updatedSentimentBreakdown });
          // console.log("Message sentiment added:", {
          //   sentiment,
          //   updatedSentimentBreakdown,
          // });
        }
      },

      reset: () => {
        set({
          stats: null,
          sentimentBreakdown: null,
          isLoading: false,
          error: null,
        });
        // console.log("Chat store reset");
      },
    }),
    {
      name: "chat-store",
    }
  )
);
