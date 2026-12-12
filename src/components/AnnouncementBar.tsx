"use client";

import { siteConfig } from "@/lib/siteConfig";

export default function AnnouncementBar() {
  if (!siteConfig.announcement.visible) return null;

  return (
    <div className="bg-gradient-to-r from-berry-magenta via-electric-pink to-orchid-purple text-white text-center py-2.5 px-4 text-sm font-medium tracking-wide">
      <p>{siteConfig.announcement.text}</p>
    </div>
  );
}
