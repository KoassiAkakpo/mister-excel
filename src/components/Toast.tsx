import { useToast } from "../store";

export default function Toast() {
  const { msg, visible } = useToast();
  return (
    <div role="status" aria-live="polite"
      className={`fixed bottom-[26px] left-1/2 z-50 -translate-x-1/2 rounded-xl bg-forest px-6 py-[13px] text-sm font-bold text-white shadow-[0_12px_32px_rgba(11,59,44,.35)] transition duration-300 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-20 opacity-0"}`}>
      {msg}
    </div>
  );
}
