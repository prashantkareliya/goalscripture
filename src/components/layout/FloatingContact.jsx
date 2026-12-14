import { Icon } from "@/components/ui/Icon";
import { COMPANY_INFO } from "@/data/company";

/** Always-visible WhatsApp and call buttons in the bottom-right corner. */
export function FloatingContact() {
  return (
    <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-30 flex flex-col gap-3 sm:right-6">
      <a
        href={COMPANY_INFO.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp (opens in a new tab)"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1fa855] text-white shadow-[0_10px_24px_-8px_rgba(0,0,0,0.45)] transition-transform hover:scale-105"
      >
        <Icon name="whatsapp" className="h-6 w-6" />
      </a>
      <a
        href={`tel:${COMPANY_INFO.phoneHref}`}
        aria-label={`Call us on ${COMPANY_INFO.phone}`}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white shadow-[0_10px_24px_-8px_rgba(0,0,0,0.45)] transition-transform hover:scale-105"
      >
        <Icon name="phone" className="h-5 w-5" />
      </a>
    </div>
  );
}
