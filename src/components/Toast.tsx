import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { Check } from 'lucide-react';

type ShowToast = (message: string) => void;
const ToastContext = createContext<ShowToast>(() => {});
export const useToast = () => useContext(ToastContext);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [msg, setMsg] = useState<{ id: number; text: string } | null>(null);
  const timer = useRef<number | undefined>(undefined);

  const show = useCallback<ShowToast>((text) => {
    window.clearTimeout(timer.current);
    setMsg({ id: Date.now(), text });
    timer.current = window.setTimeout(() => setMsg(null), 3200);
  }, []);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <ToastContext.Provider value={show}>
      {children}
      <div aria-live="polite" role="status" className="pointer-events-none fixed inset-x-0 bottom-0 z-[60] flex justify-center px-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
        {msg && (
          <div
            key={msg.id}
            className="animate-toast pointer-events-auto flex w-full max-w-sm items-start gap-2.5 rounded-2xl border border-white/[0.12] bg-[#1d2129] px-4 py-3 text-[14px] font-medium leading-snug text-snow"
          >
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-alpine" strokeWidth={1.75} aria-hidden />
            <span>{msg.text}</span>
          </div>
        )}
      </div>
    </ToastContext.Provider>
  );
}
