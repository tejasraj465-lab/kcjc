import React from 'react';
import { WHATSAPP_NUMBER } from '../utils/whatsapp';

const WHATSAPP_MESSAGE = 'Hello! I would like to know more about Krishna Chaitanya Junior College.';

export const WhatsAppButton: React.FC = () => {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed z-50 bottom-20 right-4 sm:bottom-6 sm:right-6 flex items-center gap-2 bg-[#25D366] hover:bg-[#1DA851] text-white font-bold rounded-full shadow-lg shadow-black/20 pl-3 pr-3 sm:pr-5 py-3 transition-all duration-200 hover:scale-105 active:scale-95"
    >
      {/* WhatsApp Icon */}
      <svg
        viewBox="0 0 32 32"
        className="w-7 h-7 sm:w-6 sm:h-6 shrink-0"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M16.004 3C9.376 3 4 8.373 4 15c0 2.386.703 4.61 1.912 6.472L4 29l7.72-1.865A11.94 11.94 0 0 0 16.004 27C22.63 27 28 21.627 28 15S22.63 3 16.004 3Zm0 21.75a9.7 9.7 0 0 1-4.95-1.354l-.355-.21-4.585 1.107 1.127-4.463-.232-.366A9.71 9.71 0 0 1 5.25 15c0-5.93 4.824-10.75 10.754-10.75S26.75 9.07 26.75 15 21.934 24.75 16.004 24.75Zm5.61-7.302c-.307-.154-1.818-.897-2.1-1-.283-.103-.489-.154-.695.154-.206.308-.798 1-.978 1.205-.18.205-.36.23-.667.077-.307-.154-1.297-.478-2.47-1.523-.913-.814-1.53-1.82-1.709-2.128-.18-.308-.02-.474.135-.627.138-.138.307-.36.46-.539.154-.18.205-.308.307-.513.103-.205.051-.385-.026-.539-.077-.154-.695-1.675-.953-2.294-.251-.603-.506-.522-.695-.532l-.593-.01c-.205 0-.539.077-.822.385-.283.308-1.077 1.052-1.077 2.566 0 1.513 1.103 2.975 1.257 3.18.154.205 2.17 3.312 5.257 4.644.735.317 1.308.507 1.755.649.737.234 1.408.201 1.938.122.591-.088 1.818-.744 2.075-1.462.257-.718.257-1.333.18-1.462-.077-.128-.283-.205-.59-.36Z" />
      </svg>
      <span className="hidden sm:inline text-sm whitespace-nowrap">Chat with us</span>
    </a>
  );
};
