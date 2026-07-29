export const WHATSAPP_NUMBER = '916302275510'; // +91 63022 75510 (country code, no + or spaces)

/**
 * Opens WhatsApp (app on mobile, WhatsApp Web on desktop) in a new tab,
 * pre-filled with the given message, addressed to the college's number.
 */
export const sendToWhatsApp = (message: string): void => {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
};
