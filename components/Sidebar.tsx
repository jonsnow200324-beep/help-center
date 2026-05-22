"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronRight } from "lucide-react";

type LeafItem = { label: string; href: string };
type ChildItem = { label: string; href: string; children?: LeafItem[] };
type SidebarNavItem = { label: string; href: string; children?: ChildItem[] };
type SidebarGroup = { section: string; items: SidebarNavItem[] };

// ─── Data ─────────────────────────────────────────────────────────────────────

const sidebarData: SidebarGroup[] = [
  {
    section: "QUICK START",
    items: [
      { label: "About 360airo", href: "/docs/about" },
      { label: "Our USP", href: "/docs/usp" },
      { label: "Free Trial Features", href: "/docs/free-trial" },
      { label: "Features Snapshot", href: "/docs/features" },
      {
        label: "App Section",
        href: "/docs/app-section",
        children: [
          { label: "Quick Start", href: "/docs/app-section/quick-start" },
          { label: "Campaign Dashboard", href: "/docs/app-section/campaign-dashboard" },
          { label: "Prospects", href: "/docs/app-section/prospects" },
          { label: "Companies", href: "/docs/app-section/company" },
          { label: "Reports", href: "/docs/app-section/reports" },
          { label: "Campaign Inbox", href: "/docs/app-section/campaign-inbox" },
          { label: "Tasks", href: "/docs/app-section/task" },
          { label: "LeadFinder", href: "/docs/app-section/lead-finder" },
          { label: "Settings", href: "/docs/app-section/settings" },
        ],
      },
    ],
  },

  {
    section: "OVERVIEW",
    items:[
      { label: "Dashboard", href: "/docs/overview/dashboard" },
    ],
  },

  {
    section: "TEAM MANAGEMENT",
    items: [
      { label: "Managing Teams", href: "/docs/team-management/managing-teams" },
      { label: "Adding Members To Your Team", href: "/docs/team-management/adding-members-to-team" },
      { label: "Changing Team Name (Non-Agency)", href: "/docs/team-management/changing-team-name-non-agency" },
      { label: "Roles & Permissions", href: "/docs/team-management/roles-permissions" },
      { label: "2-Factor Authentication", href: "/docs/team-management/2-factor-authentication" },
    ],
  },

  {
    section: "REFERRAL PROGRAM",
    items: [
      { label: "Referral Program", href: "/docs/referral-program/referral-program" },
    ],
  },

  {
    section: "TROUBLESHOOT",
    items: [
      { label: "Campaign Emails Not Being Sent", href: "/docs/troubleshoot/campaign-emails-not-being-sent" },
      { label: "Suspended Campaigns", href: "/docs/troubleshoot/suspended-campaigns" },
    ],
  },

  {
    section: "GUIDES AND CHEATSHEETS",
    items: [
      { label: "Best Practices for Cold Emailing", href: "/docs/guides-and-cheatsheets/best-practices-cold-emailing" },
      { label: "Open Rate Cheat Sheet", href: "/docs/guides-and-cheatsheets/open-rate-cheat-sheet" },
      { label: "Bounce Rate Cheat Sheet", href: "/docs/guides-and-cheatsheets/bounce-rate-cheat-sheet" },
      { label: "Reply Rate Cheat Sheet", href: "/docs/guides-and-cheatsheets/reply-rate-cheat-sheet" },
      { label: "Common Spam-Trigger Words", href: "/docs/guides-and-cheatsheets/common-spam-trigger-words" },
      { label: "Avoid Spam Cheat Sheet", href: "/docs/guides-and-cheatsheets/avoid-spam-cheat-sheet" },
      { label: "Restart Campaign Paused Guide", href: "/docs/guides-and-cheatsheets/restart-campaign-paused-guide" },
      { label: "New Campaign Review Guide", href: "/docs/guides-and-cheatsheets/new-campaign-review-guide" },
      { label: "Cheat Sheet: Human-Like Sending", href: "/docs/guides-and-cheatsheets/cheat-sheet-human-like-sending" },
      { label: "Cheat Sheet: Bounce Shield", href: "/docs/guides-and-cheatsheets/cheat-sheet-bounce-shield" },
      { label: "Cheat Sheet: Best Time to Send Emails", href: "/docs/guides-and-cheatsheets/cheat-sheet-best-time-to-send" },
    ],
  },

  {
    section: "OTHER OUTREACH PROGRAMS",
    items: [
      { label: "Internship Outreach Guide", href: "/docs/other-outreach-programs/internship-outreach-guide" },
    ],
  },

  {
    section: "AGENCY MANAGEMENT",
    items: [
      {
        label: "Managing Agency",
        href: "/docs/agency-management/managing-agency",
        children: [
          { label: "Adding A New Client To Your Agency Account", href: "/docs/agency-management/managing-agency/adding-new-client" },
          { label: "Inviting Team Members To Manage A Client's Campaign", href: "/docs/agency-management/managing-agency/inviting-team-members-manage-client" },
          { label: "Switching Between Teams", href: "/docs/agency-management/managing-agency/switching-between-teams" },
          { label: "Changing Team Name (Agency)", href: "/docs/agency-management/managing-agency/changing-team-name-agency" },
        ],
      },
      {
        label: "Agency Team Permissions",
        href: "/docs/agency-management/agency-team-permissions",
        children: [
          { label: "Enable/Disable Teams", href: "/docs/agency-management/agency-team-permissions/enable-disable-teams" },
          { label: "Edit Role Of A Member", href: "/docs/agency-management/agency-team-permissions/edit-role-of-a-member" },
          { label: "Edit Role Permissions", href: "/docs/agency-management/agency-team-permissions/edit-role-permissions" },
        ],
      },
    ],
  },

  {
    section: "360AIRO CREDITS",
    items: [
      { label: "360airo Credits", href: "/docs/360airo-outreach/360airo-credits" },
    ],
  },
];

// ─── Level 3: Leaf Link ────────────────────────────────────────────────────────

function LeafLink({ item, pathname }: { item: LeafItem; pathname: string }) {
  const isActive = pathname === item.href;
  return (
    <Link
      href={item.href}
      className={`block px-3 py-1.5 rounded-lg text-xs transition-all ${
        isActive
          ? "bg-blue-600/20 text-blue-600 dark:text-blue-400 font-semibold"
          : "text-slate-500 dark:text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
      }`}
    >
      {item.label}
    </Link>
  );
}

// ─── Level 2: Child Item ───────────────────────────────────────────────────────

function ChildItem({ item, pathname }: { item: ChildItem; pathname: string }) {
  const hasChildren = Array.isArray(item.children) && item.children.length > 0;
  const isLeafActive = hasChildren
    ? item.children!.some((c) => pathname === c.href)
    : false;
  const [open, setOpen] = useState<boolean>(isLeafActive || pathname === item.href);
  const isActive = pathname === item.href;

  if (hasChildren) {
    return (
      <div>
        <button
          onClick={() => setOpen((p) => !p)}
          className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-xs transition-all ${
            isActive || isLeafActive
              ? "bg-blue-600/20 text-blue-600 dark:text-blue-400"
              : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
          }`}
        >
          <span className="font-medium text-left">{item.label}</span>
          {open ? (
            <ChevronDown className="w-3 h-3 flex-shrink-0" />
          ) : (
            <ChevronRight className="w-3 h-3 flex-shrink-0" />
          )}
        </button>
        {open && (
          <div className="mt-0.5 ml-3 pl-3 border-l border-slate-200 dark:border-slate-700/60 space-y-0.5">
            {item.children!.map((leaf) => (
              <LeafLink key={leaf.href} item={leaf} pathname={pathname} />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <Link
      href={item.href}
      className={`block px-3 py-1.5 rounded-lg text-xs transition-all ${
        isActive
          ? "bg-blue-600/20 text-blue-600 dark:text-blue-400 font-semibold"
          : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
      }`}
    >
      {item.label}
    </Link>
  );
}

// ─── Level 1: Top Nav Item ─────────────────────────────────────────────────────

function SidebarItem({ item, pathname }: { item: SidebarNavItem; pathname: string }) {
  const hasChildren = Array.isArray(item.children) && item.children.length > 0;
  const isChildActive = hasChildren
    ? item.children!.some(
        (child) =>
          pathname === child.href ||
          (child.children?.some((leaf) => pathname === leaf.href) ?? false)
      )
    : false;
  const [open, setOpen] = useState<boolean>(isChildActive || pathname === item.href);
  const isActive = pathname === item.href;

  if (hasChildren) {
    return (
      <div>
        <button
          onClick={() => setOpen((prev) => !prev)}
          className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all ${
            isActive || isChildActive
              ? "bg-blue-600/20 text-blue-600 dark:text-blue-400"
              : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
          }`}
        >
          <span className="font-medium text-left">{item.label}</span>
          {open ? (
            <ChevronDown className="w-4 h-4 flex-shrink-0" />
          ) : (
            <ChevronRight className="w-4 h-4 flex-shrink-0" />
          )}
        </button>
        {open && (
          <div className="mt-1 ml-3 pl-3 border-l border-slate-200 dark:border-slate-700 space-y-0.5">
            {item.children!.map((child) => (
              <ChildItem key={child.href} item={child} pathname={pathname} />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <Link
      href={item.href}
      className={`block px-3 py-2 rounded-lg text-sm transition-all ${
        isActive
          ? "bg-blue-600/20 text-blue-600 dark:text-blue-400 font-semibold"
          : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
      }`}
    >
      {item.label}
    </Link>
  );
}

// ─── Main Sidebar ──────────────────────────────────────────────────────────────

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      className="fixed top-14 left-0 w-64 h-[calc(100vh-3.5rem)]
        bg-slate-50 dark:bg-slate-900
        border-r border-slate-200 dark:border-slate-800
        overflow-y-auto z-40 transition-colors duration-200"
    >
      <nav className="px-3 py-5 pb-10 space-y-6">
        {sidebarData.map((group, index) => (
          <div key={group.section}>
            {index === sidebarData.length - 1 && (
              <div className="border-t border-slate-200 dark:border-slate-700/60 mb-6" />
            )}
            <p className="text-xs font-semibold uppercase tracking-widest px-3 mb-2 text-slate-400 dark:text-slate-500">
              {group.section}
            </p>
            <div className="space-y-0.5">
              {group.items.map((item) => (
                <SidebarItem key={item.href} item={item} pathname={pathname} />
              ))}
            </div>
          </div>
        ))}
      </nav>
    </aside>
  );
}