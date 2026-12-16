export default function ToastBanner({ message, accentHex }) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 left-1/2 z-[70] -translate-x-1/2 border bg-[#111318]/95 px-4 py-2.5 font-mono-tech text-xs uppercase tracking-[0.16em] text-[#f7f5f0] shadow-xl backdrop-blur-md"
      style={{ borderColor: accentHex }}
    >
      {message}
    </div>
  );
}
