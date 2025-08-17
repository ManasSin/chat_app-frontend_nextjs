// make a page that shows the session statistics

import { SessionStats, SentimentBreakdown } from "@/lib/types";
import { StatsSkeleton } from "../ui/StatsSkeleton";
import { StatsPanel } from "../StatsPanel";

function SessionStatistics({
  isLoading,
  stats,
  sentimentBreakdown,
}: {
  isLoading: boolean;
  stats: SessionStats | null;
  sentimentBreakdown: SentimentBreakdown | null;
}) {
  if (isLoading) {
    return (
      <div className="w-full bg-gray-50 border-l overflow-y-auto">
        <div className="p-6">
          <StatsSkeleton />
        </div>
      </div>
    );
  }

  if (stats === null && !isLoading) {
    return (
      <div className="w-full bg-gray-50 border-l overflow-y-auto">
        <div className="p-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-center text-gray-500">
              <p className="text-sm">No statistics available</p>
              <p className="text-xs mt-1">Start chatting to see analytics</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-gray-50 border-l overflow-y-auto">
      <div className="p-6">
        <StatsPanel
          stats={
            stats || {
              total_messages: 0,
              total_words: 0,
              questions_asked: 0,
              avg_message_length: 0,
              total_positive_messages: 0,
              total_negative_messages: 0,
              total_neutral_messages: 0,
            }
          }
          isLoading={isLoading}
          sentimentBreakdown={
            sentimentBreakdown || {
              positive: 0,
              negative: 0,
              neutral: 0,
              total: 0,
            }
          }
        />
      </div>
    </div>
  );
}

export default SessionStatistics;
