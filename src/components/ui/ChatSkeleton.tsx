import { Skeleton, SkeletonAvatar, SkeletonText } from "./Skeleton";

export function ChatSkeleton() {
  return (
    <div className="space-y-6 p-6">
      {/* System message skeleton */}
      <div className="flex justify-start">
        <div className="max-w-[70%]">
          <div className="flex items-start gap-3">
            <SkeletonAvatar size="sm" />
            <div className="space-y-2">
              <div className="bg-gray-200 rounded-lg px-4 py-2">
                <SkeletonText lines={2} />
              </div>
              <div className="flex flex-wrap gap-1">
                <Skeleton className="h-5 w-16 rounded-full" />
                <Skeleton className="h-5 w-20 rounded-full" />
                <Skeleton className="h-5 w-14 rounded-full" />
              </div>
              <Skeleton className="h-3 w-12" />
            </div>
          </div>
        </div>
      </div>

      {/* User message skeleton */}
      <div className="flex justify-end">
        <div className="max-w-[70%]">
          <div className="space-y-2">
            <div className="bg-blue-500 rounded-lg px-4 py-2">
              <SkeletonText lines={1} className="[&>div]:bg-blue-400" />
            </div>
            <div className="flex flex-wrap gap-1 justify-end">
              <Skeleton className="h-5 w-16 rounded-full" />
              <Skeleton className="h-5 w-20 rounded-full" />
            </div>
            <div className="text-right">
              <Skeleton className="h-3 w-12 ml-auto" />
            </div>
          </div>
        </div>
      </div>

      {/* Another system message skeleton */}
      <div className="flex justify-start">
        <div className="max-w-[70%]">
          <div className="flex items-start gap-3">
            <SkeletonAvatar size="sm" />
            <div className="space-y-2">
              <div className="bg-gray-200 rounded-lg px-4 py-2">
                <SkeletonText lines={3} />
              </div>
              <div className="flex flex-wrap gap-1">
                <Skeleton className="h-5 w-16 rounded-full" />
                <Skeleton className="h-5 w-18 rounded-full" />
                <Skeleton className="h-5 w-20 rounded-full" />
                <Skeleton className="h-5 w-14 rounded-full" />
              </div>
              <Skeleton className="h-3 w-12" />
            </div>
          </div>
        </div>
      </div>

      {/* User message skeleton */}
      <div className="flex justify-end">
        <div className="max-w-[70%]">
          <div className="space-y-2">
            <div className="bg-blue-500 rounded-lg px-4 py-2">
              <SkeletonText lines={2} className="[&>div]:bg-blue-400" />
            </div>
            <div className="flex flex-wrap gap-1 justify-end">
              <Skeleton className="h-5 w-16 rounded-full" />
              <Skeleton className="h-5 w-20 rounded-full" />
              <Skeleton className="h-5 w-14 rounded-full" />
            </div>
            <div className="text-right">
              <Skeleton className="h-3 w-12 ml-auto" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ChatMessageSkeleton() {
  return (
    <div className="flex justify-start mb-4">
      <div className="max-w-[70%]">
        <div className="flex items-start gap-3">
          <SkeletonAvatar size="sm" />
          <div className="space-y-2">
            <div className="bg-gray-200 rounded-lg px-4 py-2">
              <SkeletonText lines={2} />
            </div>
            <div className="flex flex-wrap gap-1">
              <Skeleton className="h-5 w-16 rounded-full" />
              <Skeleton className="h-5 w-20 rounded-full" />
              <Skeleton className="h-5 w-14 rounded-full" />
            </div>
            <Skeleton className="h-3 w-12" />
          </div>
        </div>
      </div>
    </div>
  );
}
