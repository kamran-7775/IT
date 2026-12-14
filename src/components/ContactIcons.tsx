import { FaLinkedin, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";

// The real brand logos for each way to get in touch, in their own colours.

export function GmailIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="52 42 88 66" className={className} aria-hidden="true">
      <path fill="#4285f4" d="M58 108h14V74L52 59v43c0 3.32 2.69 6 6 6" />
      <path fill="#34a853" d="M120 108h14c3.32 0 6-2.69 6-6V59l-20 15" />
      <path fill="#fbbc04" d="M120 48v26l20-15v-8c0-7.42-8.47-11.65-14.4-7.2" />
      <path fill="#ea4335" d="M72 74V48l24 18 24-18v26L96 92" />
      <path fill="#c5221f" d="M52 51v8l20 15V48l-5.6-4.2c-5.94-4.45-14.4-.22-14.4 7.2" />
    </svg>
  );
}

export function WhatsAppIcon({ className = "size-5" }: { className?: string }) {
  return <FaWhatsapp className={`text-[#25D366] ${className}`} aria-hidden="true" />;
}

export function LinkedInIcon({ className = "size-5" }: { className?: string }) {
  return <FaLinkedin className={`text-[#0A66C2] ${className}`} aria-hidden="true" />;
}

export function PhoneIcon({ className = "size-5" }: { className?: string }) {
  return <FaPhoneAlt className={`text-[#8fb0ff] ${className}`} aria-hidden="true" />;
}
