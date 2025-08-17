export interface Message {
  id: string;
  content: string;
  sender: "user" | "system";
  timestamp: Date;
  analytics?: MessageAnalytics;
}

export interface DirectMessage {
  id: string;
  content: string;
  sender: "user" | "system";
  timestamp: Date;
  sentiment: "positive" | "negative" | "neutral";
  word_count: number;
  is_question: boolean;
  char_count: number;
  sentence_count: number;
}

export interface MessageAnalytics {
  sentiment: "positive" | "negative" | "neutral";
  wordCount: number;
  isQuestion: boolean;
  charCount: number;
  sentenceCount: number;
}

export interface SessionStats {
  total_messages: number;
  total_words: number;
  questions_asked: number;
  avg_message_length: number;
  total_positive_messages: number;
  total_negative_messages: number;
  total_neutral_messages: number;
}

export interface SentimentBreakdown {
  positive: number;
  negative: number;
  neutral: number;
  total: number;
}

export interface ChatSession {
  id: string;
  messages: Message[];
  stats: SessionStats;
  createdAt: Date;
  updatedAt: Date;
}

export interface WebSocketMessageResponse {
  type: "message_response";
  original_message: string;
  echo: string;
  analytics: {
    word_count: number;
    char_count: number;
    sentence_count: number;
    is_question: boolean;
    sentiment: "positive" | "negative" | "neutral";
  };
  session_stats: {
    total_messages: number;
    total_words: number;
    questions_asked: number;
    avg_message_length: number;
    total_positive_messages: number;
    total_negative_messages: number;
    total_neutral_messages: number;
  };
}

export interface WebSocketPayload {
  message: string;
}
