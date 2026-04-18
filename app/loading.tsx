import { SkeletonGrid } from "@/components/SkeletonCard";

export default function Loading() {
  return (
    <div className="space-y-5">
      <div className="h-32 skeleton-bg rounded-2xl" />
      <SkeletonGrid count={6} />
    </div>
  );
}
