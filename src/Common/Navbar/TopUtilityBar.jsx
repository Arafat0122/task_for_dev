import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";

export default function TopUtilityBar() {
    return (
        <div className="w-full bg-obsidian text-[#dfcbb5] py-2.5 px-4 md:px-8 flex flex-row justify-between items-center text-xs tracking-wider gap-2 sm:gap-0">

            {/* WhatsApp Direct Anchor */}
            <a
                href="https://wa.me/121212121212?text=Hi%20Claudia%2C%20I%27d%20like%20to%20enquire%20about%20booking%20a%20wellness%20session%20with%20Purls%21"
                target="_blank"
                rel="noopener noreferrer"
                title="Chat with Claudia on WhatsApp Direct"
                className="flex items-center gap-2 hover:text-purls-cyan transition-colors font-sans"
            >
                <FaWhatsapp className="w-4 h-4 text-gray-400 sm:text-inherit" />
                <span className="font-semibold">+121212121212</span>
            </a>

            {/* Social Profile Navigation Links */}
            <div className="flex items-center gap-6 font-sans text-sm">
                <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Follow Purls on Facebook"
                    className="hover:text-purls-cyan transition-colors p-1"
                >
                    <FaFacebookF className="w-3.5 h-3.5" />
                </a>
                <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Follow Purls on Instagram"
                    className="hover:text-purls-cyan transition-colors p-1"
                >
                    <FaInstagram className="w-4 h-4" />
                </a>
                <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Connect with Claudia on LinkedIn"
                    className="hover:text-purls-cyan transition-colors p-1"
                >
                    <FaLinkedinIn className="w-4 h-4" />
                </a>
            </div>

        </div>
    );
}