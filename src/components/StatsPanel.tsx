"use client";

import { SentimentBreakdown, SessionStats } from "@/lib/types";
import {
  BarChart3,
  MessageSquare,
  FileText,
  HelpCircle,
  Clock,
} from "lucide-react";

interface StatsPanelProps {
  stats: SessionStats;
  isLoading?: boolean;
  sentimentBreakdown?: SentimentBreakdown;
}

export function StatsPanel({
  stats,
  isLoading,
  sentimentBreakdown,
}: StatsPanelProps) {
  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 animate-pulse">
        <div className="h-4 bg-gray-200 rounded w-1/3 mb-4"></div>
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-3 bg-gray-200 rounded w-full"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 w-full">
      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
        <BarChart3 className="w-5 h-5 text-blue-600" />
        Session Statistics
      </h3>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-blue-50 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-2">
            <MessageSquare className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-900">Messages</span>
          </div>
          <p className="text-2xl font-bold text-blue-900">
            {stats.total_messages}
          </p>
        </div>

        <div className="bg-green-50 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-2">
            <FileText className="w-4 h-4 text-green-600" />
            <span className="text-sm font-medium text-green-900">Words</span>
          </div>
          <p className="text-2xl font-bold text-green-900">
            {stats.total_words}
          </p>
        </div>

        <div className="bg-purple-50 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-2">
            <HelpCircle className="w-4 h-4 text-purple-600" />
            <span className="text-sm font-medium text-purple-900">
              Questions
            </span>
          </div>
          <p className="text-2xl font-bold text-purple-900">
            {stats.questions_asked}
          </p>
        </div>

        <div className="bg-orange-50 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-4 h-4 text-orange-600" />
            <span className="text-sm font-medium text-orange-900">
              Avg Length
            </span>
          </div>
          <p className="text-2xl font-bold text-orange-900">
            {stats.avg_message_length}
          </p>
        </div>
      </div>

      {sentimentBreakdown && (
        <div className="space-y-2 mt-6">
          <h4 className="text-sm font-medium text-gray-700 mb-2">
            Sentiment Breakdown
          </h4>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Positive</span>
            <div className="flex items-center gap-2">
              <div className="w-24 bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full"></div>
              </div>
              <span className="text-sm font-medium text-gray-900">
                {sentimentBreakdown.total > 0
                  ? Math.round(
                      (sentimentBreakdown.positive / sentimentBreakdown.total) *
                        100
                    )
                  : 0}
                %
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Neutral</span>
            <div className="flex items-center gap-2">
              <div className="w-24 bg-gray-200 rounded-full h-2">
                <div className="bg-gray-500 h-2 rounded-full"></div>
              </div>
              <span className="text-sm font-medium text-gray-900">
                {sentimentBreakdown.total > 0
                  ? Math.round(
                      (sentimentBreakdown.neutral / sentimentBreakdown.total) *
                        100
                    )
                  : 0}
                %
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Negative</span>
            <div className="flex items-center gap-2">
              <div className="w-24 bg-gray-200 rounded-full h-2">
                <div className="bg-red-500 h-2 rounded-full"></div>
              </div>
              <span className="text-sm font-medium text-gray-900">
                {sentimentBreakdown.total > 0
                  ? Math.round(
                      (sentimentBreakdown.negative / sentimentBreakdown.total) *
                        100
                    )
                  : 0}
                %
              </span>
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <h4 className="text-sm font-medium text-gray-700 mb-2">
          Connection Info
        </h4>
        <p className="text-xs text-gray-600">
          Messages are sent via WebSocket to the backend for processing and
          analytics.
        </p>
      </div>
    </div>
  );
}
