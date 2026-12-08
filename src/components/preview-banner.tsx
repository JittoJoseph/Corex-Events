/** Marks pages that show a fest which is not the live one. */
export default function PreviewBanner({ title }: { title: string }) {
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[60] rounded-full bg-yellow-300 px-4 py-2 text-xs font-semibold text-black shadow-lg">
      Preview of {title}, not the live website
    </div>
  );
}
