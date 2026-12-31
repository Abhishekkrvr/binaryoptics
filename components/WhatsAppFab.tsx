"use client";
import { waLink } from "@/lib/data";

export default function WhatsAppFab() {
  return (
    <a href={waLink("Hi Binary Optics, I want to know more about your frames.")} target="_blank" rel="noopener noreferrer" aria-label="Chat with Binary Optics on WhatsApp" data-cursor="Chat"
      className="wa-fab fixed bottom-4 right-4 z-40 flex h-12 items-center gap-2 rounded-full bg-[#1fa855] px-4 text-[13px] font-semibold text-white shadow-lg transition-transform hover:scale-105 md:bottom-6 md:right-6">
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.200zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.100l-.8 1c-.1.200-.3.200-.5.100-.7-.3-1.500-.8-2.100-1.400-.6-.5-1-1.200-1.200-1.500-.1-.2 0-.4.100-.5l.4-.5.200-.4c.1-.1 0-.3 0-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.100-.6.300-.6.600-.9 1.300-.9 2.100.1 1 .5 1.900 1.100 2.700 1.200 1.700 2.800 3 4.700 3.700.6.200 1.100.3 1.600.2.800-.1 1.600-.7 1.800-1.400.1-.3.100-.6.100-.7-.1-.2-.2-.2-.4-.3z"/></svg>
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
