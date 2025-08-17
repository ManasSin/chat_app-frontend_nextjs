import { toast } from "sonner";
import {
  WebSocketMessageResponse,
  WebSocketPayload,
  Message,
  SessionStats,
  SentimentBreakdown,
} from "./types";

export class ChatWebSocket {
  private ws: WebSocket | null = null;
  private sessionId: string;
  private onMessageReceived: (response: WebSocketMessageResponse) => void;
  private onConnectionChange: (isConnected: boolean) => void;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectDelay = 1000;

  constructor(
    sessionId: string,
    onMessageReceived: (response: WebSocketMessageResponse) => void,
    onConnectionChange: (isConnected: boolean) => void
  ) {
    this.sessionId = sessionId;
    this.onMessageReceived = onMessageReceived;
    this.onConnectionChange = onConnectionChange;
  }

  connect(): void {
    try {
      this.ws = new WebSocket(`ws://localhost:8000/ws/chat/${this.sessionId}`);

      this.ws.onopen = () => {
        // console.log("WebSocket connected");
        this.reconnectAttempts = 0;
        this.onConnectionChange(true);
      };

      this.ws.onmessage = (event) => {
        try {
          const data: WebSocketMessageResponse = JSON.parse(event.data);
          if (data.type === "message_response") {
            this.onMessageReceived(data);
          }
        } catch (error) {
          console.error("Failed to parse WebSocket message:", error);
        }
      };

      this.ws.onclose = (event) => {
        // console.log("WebSocket disconnected:", event.code, event.reason);
        this.onConnectionChange(false);

        if (
          event.code !== 1000 &&
          this.reconnectAttempts < this.maxReconnectAttempts
        ) {
          this.scheduleReconnect();
        }
      };

      this.ws.onerror = (error) => {
        toast.error("Failed to connect. Please refresh the page.");
        console.error("WebSocket error:", error);
        this.onConnectionChange(false);
      };
    } catch (error) {
      toast.error("Failed to connect. Please refresh the page.");
      console.error("Failed to create WebSocket connection:", error);
      this.onConnectionChange(false);
    }
  }

  private scheduleReconnect(): void {
    this.reconnectAttempts++;
    const delay = this.reconnectDelay * Math.pow(2, this.reconnectAttempts - 1);

    // console.log(
    //   `Scheduling reconnect attempt ${this.reconnectAttempts} in ${delay}ms`
    // );

    setTimeout(() => {
      if (this.ws?.readyState === WebSocket.CLOSED) {
        this.connect();
      }
    }, delay);
  }

  sendMessage(message: string): boolean {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      const payload: WebSocketPayload = { message };
      this.ws.send(JSON.stringify(payload));
      return true;
    }
    return false;
  }

  disconnect(): void {
    if (this.ws) {
      this.ws.close(1000, "User initiated disconnect");
      this.ws = null;
    }
  }

  isConnected(): boolean {
    return this.ws?.readyState === WebSocket.OPEN;
  }

  static convertResponseToMessage(response: WebSocketMessageResponse): Message {
    return {
      id: Date.now().toString(),
      content: response.echo,
      sender: "system",
      timestamp: new Date(),
      analytics: {
        sentiment: response.analytics.sentiment,
        wordCount: response.analytics.word_count,
        isQuestion: response.analytics.is_question,
        charCount: response.analytics.char_count,
        sentenceCount: response.analytics.sentence_count,
      },
    };
  }

  static convertResponseToSentimentBreakdown(
    response: WebSocketMessageResponse
  ): SentimentBreakdown {
    const sentimentBreakdown: SentimentBreakdown = {
      positive: 0,
      negative: 0,
      neutral: 0,
      total: 0,
    };

    if (response.analytics.sentiment === "positive") {
      sentimentBreakdown.positive++;
    } else if (response.analytics.sentiment === "negative") {
      sentimentBreakdown.negative++;
    } else if (response.analytics.sentiment === "neutral") {
      sentimentBreakdown.neutral++;
    }
    sentimentBreakdown.total++;
    return sentimentBreakdown;
  }

  static convertResponseToStats(
    response: WebSocketMessageResponse
  ): SessionStats {
    return {
      total_messages: response.session_stats.total_messages,
      total_words: response.session_stats.total_words,
      questions_asked: response.session_stats.questions_asked,
      avg_message_length: response.session_stats.avg_message_length,
      total_positive_messages: response.session_stats.total_positive_messages,
      total_negative_messages: response.session_stats.total_negative_messages,
      total_neutral_messages: response.session_stats.total_neutral_messages,
    };
  }
}
