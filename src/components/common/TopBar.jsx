import React from "react";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaPhoneAlt,
  FaYoutube,
} from "react-icons/fa";
import { RiInstagramFill } from "react-icons/ri";

const announcements = [
  "🚀 Free Shipping on Orders Above ₹999",
  "🔥 New Collection is Live",
  "🎉 Get 20% Off on Your First Order",
  "📦 Fast & Secure Delivery",
];

const socialLinks = [
  { name: "Facebook", href: "#", icon: FaFacebookF },
  { name: "Instagram", href: "#", icon: RiInstagramFill },
  { name: "LinkedIn", href: "#", icon: FaLinkedinIn },
  { name: "YouTube", href: "#", icon: FaYoutube },
];

const TopBar = () => {
  const repeatedAnnouncements = [...announcements, ...announcements];

  return (
    <div className="w-full bg-black text-white dark:bg-orange-500 dark:text-black">
      <div className="mx-auto flex w-full max-w-[1350px] items-center overflow-hidden px-3">
        <div className="min-w-0 flex-1 overflow-hidden">
          <div className="announcement-track flex w-max">
            {repeatedAnnouncements.map((item, index) => (
              <div
                key={`${item}-${index}`}
                className="announcement-item flex shrink-0 items-center py-3 text-sm font-medium"
              >
                <span>{item}</span>
                <span className="ml-8 text-gray-400">•</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <a
            href="tel:+919852242500"
            className="flex items-center gap-2 border-l border-white/30 pl-3 text-sm font-medium hover:text-orange-400 dark:border-black/30 dark:hover:text-white"
          >
            <FaPhoneAlt size={14} aria-hidden="true" />
            <span>+91 9852242500</span>
          </a>

          <div className="flex items-center gap-3">
            {socialLinks.map(({ icon: Icon, name, href }) => (
              <a
                key={name}
                href={href}
                aria-label={name}
                title={name}
                className="flex h-5 w-5 cursor-pointer items-center justify-center transition-transform duration-200 hover:scale-110 hover:text-orange-400 dark:hover:text-white"
              >
                {React.createElement(Icon, { size: 16, "aria-hidden": true })}
              </a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .announcement-track {
          animation: announcementScroll 22s linear infinite;
          will-change: transform;
        }

        .announcement-track:hover {
          animation-play-state: paused;
        }

        @keyframes announcementScroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </div>
  );
};

export default TopBar;