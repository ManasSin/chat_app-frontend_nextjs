"use client";

import {
  fetchSessionMessages,
  handleApiError,
  refreshSessionData,
} from "@/lib/http-api";
import {
  DirectMessage,
  Message as MessageType,
  WebSocketMessageResponse,
} from "@/lib/types";
import { ChatWebSocket } from "@/lib/websocket";
import { useQuery } from "@tanstack/react-query";
import { ChevronDown, ChevronUp, RefreshCw, Wifi, WifiOff } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Message } from "./Message";
import { MessageInput } from "./MessageInput";
import SessionStatistics from "./sections/SessionStatistics";
import { ChatSkeleton } from "./ui/ChatSkeleton";
import { useChatStore } from "@/lib/store/chatStore";

interface ChatProps {
  sessionId: string;
}

export function Chat({ sessionId }: ChatProps) {
  const [localMessages, setLocalMessages] = useState<
    (MessageType | DirectMessage)[]
  >([]);
  const [isWebSocketConnected, setIsWebSocketConnected] = useState(false);
  const [webSocket, setWebSocket] = useState<ChatWebSocket | null>(null);
  const [showStatsPanel, setShowStatsPanel] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const {
    stats,
    sentimentBreakdown,
    isLoading: isLoadingStats,
    fetchStats,
    updateStats,
    addMessageSentiment,
  } = useChatStore();

  const {
    data: chatSession,
    isLoading: isLoadingSession,
    error: sessionError,
  } = useQuery({
    queryKey: ["chatSession", sessionId],
    queryFn: () => fetchSessionMessages(sessionId),
    staleTime: 30000,
  });

  useEffect(() => {
    if (sessionId) {
      fetchStats(sessionId);
    }
  }, [sessionId, fetchStats]);

  const handleWebSocketMessage = useCallback(
    (response: WebSocketMessageResponse) => {
      const systemMessage = ChatWebSocket.convertResponseToMessage(response);
      setLocalMessages((prev) => [...prev, systemMessage]);

      updateStats(ChatWebSocket.convertResponseToStats(response));
      // console.log(
      //   "Stats updated:",
      //   ChatWebSocket.convertResponseToStats(response)
      // );

      if (response.analytics.sentiment) {
        addMessageSentiment(response.analytics.sentiment);
      }
    },
    [updateStats, addMessageSentiment]
  );

  const handleShowStatsPanel = useCallback(() => {
    setShowStatsPanel(!showStatsPanel);
  }, [showStatsPanel]);

  const handleWebSocketConnectionChange = useCallback(
    (isConnected: boolean) => {
      setIsWebSocketConnected(isConnected);
    },
    []
  );

  useEffect(() => {
    const ws = new ChatWebSocket(
      sessionId,
      handleWebSocketMessage,
      handleWebSocketConnectionChange
    );

    setWebSocket(ws);
    ws.connect();

    return () => {
      ws.disconnect();
    };
  }, [sessionId, handleWebSocketMessage, handleWebSocketConnectionChange]);

  useEffect(() => {
    if (chatSession?.messages) {
      setLocalMessages(chatSession.messages);
    }
  }, [chatSession?.messages]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [localMessages]);

  const handleSendMessage = (content: string) => {
    const userMessage: MessageType = {
      id: Date.now().toString(),
      content,
      sender: "user",
      timestamp: new Date(),
      analytics: {
        sentiment: "neutral",
        wordCount: content.split(" ").length,
        isQuestion: content.includes("?"),
        charCount: content.length,
        sentenceCount: content.split(".").length,
      },
    };

    setLocalMessages((prev) => [...prev, userMessage]);

    if (webSocket && webSocket.isConnected()) {
      const sent = webSocket.sendMessage(content);
      if (!sent) {
        toast.error("Failed to send message via WebSocket");
      }
    } else {
      toast.error("WebSocket not connected");
    }
  };

  const handleRefresh = async () => {
    try {
      if (webSocket) {
        webSocket.disconnect();
        webSocket.connect();
      }

      const { stats, messages } = await refreshSessionData(sessionId);

      setLocalMessages(messages.messages);
      updateStats(stats.stats);

      toast.success("Session data refreshed successfully");
    } catch (error) {
      const errorMessage = handleApiError(error);
      toast.error(`Failed to refresh: ${errorMessage}`);
    }
  };

  if (sessionError) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-center">
        <div className="text-red-500 mb-4">
          <RefreshCw className="w-12 h-12 mx-auto mb-2" />
          <p className="text-lg font-medium">Failed to load chat session</p>
        </div>
        <button
          onClick={handleRefresh}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50 flex-col">
      <div className="bg-white border-b px-6 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-semibold text-gray-900">Chat Session</h1>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 border border-gray-200">
              {isWebSocketConnected ? (
                <Wifi className="w-5 h-5 text-green-500" />
              ) : (
                <WifiOff className="w-5 h-5 text-red-500" />
              )}
              <span className="text-sm text-gray-600">
                {isWebSocketConnected ? "Connected" : "Disconnected"}
              </span>
            </div>

            <button
              onClick={() => {
                if (webSocket) {
                  webSocket.disconnect();
                  webSocket.connect();
                }
              }}
              disabled={isLoadingSession}
              className="text-gray-500 hover:text-gray-700 transition-colors disabled:opacity-50 p-2 rounded-lg hover:bg-gray-100 border border-gray-200 cursor-pointer"
              title="Refresh WebSocket connection"
            >
              <RefreshCw
                className={`w-5 h-5 ${isLoadingSession ? "animate-spin" : ""}`}
              />
            </button>

            <button
              onClick={handleRefresh}
              className="text-gray-500 hover:text-gray-700 transition-colors disabled:opacity-50 cursor-pointer p-2 rounded-lg hover:bg-gray-100 border border-gray-200"
              title="Refresh session data"
            >
              Refresh Session
            </button>

            <button
              onClick={handleShowStatsPanel}
              className="text-gray-500 hover:text-gray-700 transition-colors disabled:opacity-50 cursor-pointer p-2 rounded-lg hover:bg-gray-100 border border-gray-200"
              title="Show stats panel"
            >
              {showStatsPanel ? (
                <ChevronUp className="w-5 h-5 md:rotate-90" />
              ) : (
                <ChevronDown className="w-5 h-5 md:rotate-90" />
              )}
            </button>
          </div>
        </div>
      </div>
      <div className="flex flex-col md:flex-row-reverse max-h-screen overflow-y-auto flex-1">
        <div
          className={`w-full h-fit md:h-full md:w-96 overflow-y-auto transition-all duration-300 border-l ${
            showStatsPanel ? "block animate-slide-in-right" : "hidden"
          }`}
        >
          <SessionStatistics
            isLoading={isLoadingStats}
            stats={stats}
            sentimentBreakdown={sentimentBreakdown}
          />
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4 md:w-full animate-fade-in duration-300 md:h-full">
          {isLoadingSession ? (
            <div className="animate-fade-in">
              <ChatSkeleton />
            </div>
          ) : localMessages.length === 0 ? (
            <div className="text-center text-gray-500 py-8 animate-fade-in">
              <div className="max-w-md mx-auto">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Start the conversation
                </h3>
                <p className="text-sm text-gray-500">
                  Send your first message to begin chatting and see analytics in
                  real-time.
                </p>
              </div>
            </div>
          ) : (
            <div className="animate-fade-in">
              {localMessages.map((message) => (
                <Message key={message.id} message={message} />
              ))}
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>
      <MessageInput
        onSendMessage={handleSendMessage}
        isLoading={false}
        disabled={isLoadingSession || !isWebSocketConnected}
      />
    </div>
  );
}
