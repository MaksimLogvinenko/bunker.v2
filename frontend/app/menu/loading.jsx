import { MenuSkeleton } from "@/components/Skeletons";

export default function Loading() {
  return (
    <main className="min-h-screen pt-[72px]">
      <div className="skeleton w-full h-[320px] md:h-[240px]" />
      <MenuSkeleton />
    </main>
  );
}
