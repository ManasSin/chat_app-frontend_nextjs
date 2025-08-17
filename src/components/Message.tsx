"use client";

import { Message as MessageType } from "@/lib/types";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";

interface MessageProps {
  message: MessageType;
}

const getSentimentColor = (sentiment: string) => {
  switch (sentiment) {
    case "positive":
      return "bg-green-100 text-green-800 border-green-200";
    case "negative":
      return "bg-red-100 text-red-800 border-red-200";
    default:
      return "bg-gray-100 text-gray-800 border-gray-200";
  }
};

export function Message({ message }: MessageProps) {
  const isUser = message.sender === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} mb-4`}>
      <div className={`max-w-[70%] ${isUser ? "order-2" : "order-1"}`}>
        <div
          className={`rounded-lg px-4 py-2 ${
            isUser ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-900"
          }`}
        >
          <p className="text-sm">{message.content}</p>
        </div>

        {message.analytics && (
          <div
            className={`flex flex-wrap gap-1 mt-2 ${
              isUser ? "justify-end" : "justify-start"
            }`}
          >
            <Badge
              variant="outline"
              className={`text-xs ${getSentimentColor(
                message.analytics.sentiment
              )}`}
            >
              {message.analytics.sentiment}
            </Badge>

            <Badge
              variant="outline"
              className="text-xs bg-blue-50 text-blue-700 border-blue-200"
            >
              {message.analytics.wordCount} words
            </Badge>

            <Badge
              variant="outline"
              className="text-xs bg-indigo-50 text-indigo-700 border-indigo-200"
            >
              {message.analytics.charCount} chars
            </Badge>

            <Badge
              variant="outline"
              className="text-xs bg-teal-50 text-teal-700 border-teal-200"
            >
              {message.analytics.sentenceCount} sentences
            </Badge>

            {message.analytics.isQuestion && (
              <Badge
                variant="outline"
                className="text-xs bg-purple-50 text-purple-700 border-purple-200"
              >
                Question
              </Badge>
            )}
          </div>
        )}

        <div
          className={`text-xs text-gray-500 mt-1 ${
            isUser ? "text-right" : "text-left"
          }`}
        >
          {format(message.timestamp, "HH:mm")}
        </div>
      </div>
    </div>
  );
}
