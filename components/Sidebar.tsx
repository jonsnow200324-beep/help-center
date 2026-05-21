"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronRight } from "lucide-react";

type LeafItem       = { label: string; href: string };
type ChildItem      = { label: string; href: string; children?: LeafItem[] };
type SidebarNavItem = { label: string; href: string; children?: ChildItem[] };
type SidebarGroup   = { section: string; items: SidebarNavItem[] };

// ─── Data ─────────────────────────────────────────────────────────────────────

const sidebarData: SidebarGroup[] = [
  {
    section: "QUICK START",
    items: [
      { label: "About 360airo",       href: "/docs/about" },
      { label: "Our USP",             href: "/docs/usp" },
      { label: "Free Trial Features", href: "/docs/free-trial" },
      { label: "Features Snapshot",   href: "/docs/features" },
      {
        label: "App Section",
        href: "/docs/app-section",
        children: [
          { label: "Quick Start",        href: "/docs/app-section/quick-start" },
          { label: "Campaign Dashboard", href: "/docs/app-section/campaign-dashboard" },
          { label: "Prospects",          href: "/docs/app-section/prospects" },
          { label: "Companies",          href: "/docs/app-section/company" },
          { label: "Reports",            href: "/docs/app-section/reports" },
          { label: "Campaign Inbox",     href: "/docs/app-section/campaign-inbox" },
          { label: "Tasks",              href: "/docs/app-section/task" },
          { label: "LeadFinder",         href: "/docs/app-section/lead-finder" },
          { label: "Settings",           href: "/docs/app-section/settings" },
        ],
      },
    ],
  },

  {
    section: "CREATE CAMPAIGNS",
    items: [
      {
        label: "Email Campaign",
        href: "/docs/email-campaign",
        children: [
          { label: "Email Sequence AI Agent",         href: "/docs/email-campaign/email-sequence-ai-agent" },
          { label: "Smart Email AI Agent",            href: "/docs/email-campaign/smart-email-ai-agent" },
          { label: "Creating Content via AI",         href: "/docs/email-campaign/creating-content-via-ai" },
          { label: "AI Email Copywriting Agent",      href: "/docs/email-campaign/ai-email-copywriting-agent" },
          { label: "AI Email Editing Agent",          href: "/docs/email-campaign/ai-email-editing-agent" },
          { label: "Create & Share Email Templates",  href: "/docs/email-campaign/create-share-email-templates" },
          { label: "Add First Email & Follow-Ups",    href: "/docs/email-campaign/add-first-email-follow-ups" },
          { label: "Integrate Sender Email",          href: "/docs/email-campaign/integrate-sender-email" },
          { label: "Receiving Replies Email Account", href: "/docs/email-campaign/receiving-replies-email-account" },
          { label: "Insert HTML Based Templates",     href: "/docs/email-campaign/insert-html-based-templates" },
        ],
      },
      {
        label: "Multichannel Drip",
        href: "/docs/multichannel",
        children: [
          { label: "Multichannel Drip Campaigns", href: "/docs/multichannel/multichannel-drip-campaigns" },
        ],
      },
      {
        label: "Adding Prospects",
        href: "/docs/adding-prospects",
        children: [
          { label: "Add Prospects - Manual",          href: "/docs/adding-prospects/manual" },
          { label: "From CSV",                        href: "/docs/adding-prospects/from-csv" },
          { label: "From 3rd Party Tools",            href: "/docs/adding-prospects/from-3rd-party-tools" },
          { label: "Using ProspectDaddy",             href: "/docs/adding-prospects/using-prospectdaddy" },
          { label: "Using Email Finders",             href: "/docs/adding-prospects/using-email-finders" },
          { label: "CSV Uploads FAQs",                href: "/docs/adding-prospects/csv-uploads-faqs" },
          { label: "Rearranging the Prospect Column", href: "/docs/adding-prospects/rearranging-prospect-column" },
          { label: "Bulk Actions for Prospects",      href: "/docs/adding-prospects/bulk-actions" },
        ],
      },
      {
        label: "Channel Setup",
        href: "/docs/channel-setup",
        children: [
          {
            label: "Email Account Setup",
            href: "/docs/channel-setup/email-account-setup",
            children: [
              { label: "Connect Google Workspace via O-Auth",                        href: "/docs/channel-setup/email-account-setup/connect-google-workspace-oauth" },
              { label: "Connect Google Workspace With App-specific Password",        href: "/docs/channel-setup/email-account-setup/connect-google-workspace-app-password" },
              { label: "Connect Microsoft 365",                                      href: "/docs/channel-setup/email-account-setup/connect-microsoft-365" },
              { label: "SMTP-IMAP",                                                  href: "/docs/channel-setup/email-account-setup/smtp-imap" },
              { label: "Configure SMTP/IMAP Accounts (Bulk Upload Emails via CSV)", href: "/docs/channel-setup/email-account-setup/configure-smtp-imap-bulk" },
              { label: "Connect SendGrid",                                           href: "/docs/channel-setup/email-account-setup/connect-sendgrid" },
              { label: "Connect Mailgun",                                            href: "/docs/channel-setup/email-account-setup/connect-mailgun" },
              { label: "Connect Rediff Account to 360airo",                         href: "/docs/channel-setup/email-account-setup/connect-rediff" },
              { label: "Connect NameCheap Account to 360airo",                      href: "/docs/channel-setup/email-account-setup/connect-namecheap" },
              { label: "Connect Your Amazon SES with 360airo",                      href: "/docs/channel-setup/email-account-setup/connect-amazon-ses" },
              { label: "Exchange",                                                   href: "/docs/channel-setup/email-account-setup/exchange" },
            ],
          },
          {
            label: "Google Workspace",
            href: "/docs/channel-setup/google-workspace",
            children: [
              { label: "Google Workspace Setup", href: "/docs/channel-setup/google-workspace/setup" },
            ],
          },
          {
            label: "LinkedIn Account Setup",
            href: "/docs/channel-setup/linkedin-account-setup",
            children: [
              { label: "LinkedIn Automation",                  href: "/docs/channel-setup/linkedin-account-setup/linkedin-automation" },
              { label: "LinkedIn Semi-Automation (Co-pilot)",  href: "/docs/channel-setup/linkedin-account-setup/linkedin-semi-automation" },
            ],
          },
          {
            label: "Calling Setup",
            href: "/docs/channel-setup/calling-setup",
            children: [
              { label: "Calling Setup Guide", href: "/docs/channel-setup/calling-setup/guide" },
            ],
          },
          {
            label: "WhatsApp Account Setup",
            href: "/docs/channel-setup/whatsapp-account-setup",
            children: [
              { label: "WhatsApp Content Setup", href: "/docs/channel-setup/whatsapp-account-setup/whatsapp-content-setup" },
            ],
          },
          {
            label: "Email Troubleshoot",
            href: "/docs/channel-setup/email-troubleshoot",
            children: [
              { label: "Unlimited Email Accounts",                                                                      href: "/docs/channel-setup/email-troubleshoot/unlimited-email-accounts" },
              { label: "Finding Your SendGrid API Key",                                                                 href: "/docs/channel-setup/email-troubleshoot/sendgrid-api-key" },
              { label: "Setup Mailgun",                                                                                 href: "/docs/channel-setup/email-troubleshoot/setup-mailgun" },
              { label: "Setup New Domain In SendGrid",                                                                  href: "/docs/channel-setup/email-troubleshoot/setup-new-domain-sendgrid" },
              { label: 'Microsoft Emails Getting Rejected with "550 5.4.1" Error',                                     href: "/docs/channel-setup/email-troubleshoot/microsoft-550-error" },
              { label: "Microsoft Consent Approval",                                                                    href: "/docs/channel-setup/email-troubleshoot/microsoft-consent-approval" },
              { label: "How to Authenticate SMTP for Microsoft Accounts - Purchased Directly Through Microsoft 365",   href: "/docs/channel-setup/email-troubleshoot/authenticate-smtp-microsoft" },
              { label: "Microsoft 365 - Resolution for Bad Outbound Senders",                                          href: "/docs/channel-setup/email-troubleshoot/microsoft-365-bad-outbound-senders" },
              { label: "Common Issues With Microsoft 365 Emails",                                                      href: "/docs/channel-setup/email-troubleshoot/microsoft-365-common-issues" },
              { label: "Change Sender Name",                                                                            href: "/docs/channel-setup/email-troubleshoot/change-sender-name" },
              { label: "How Does 360airo Use Gmail APIs",                                                              href: "/docs/channel-setup/email-troubleshoot/360airo-gmail-apis" },
              { label: "Reconnect Google Workspace With App Specific Password",                                        href: "/docs/channel-setup/email-troubleshoot/reconnect-google-workspace" },
              { label: "Email Integrations FAQs",                                                                      href: "/docs/channel-setup/email-troubleshoot/email-integrations-faqs" },
            ],
          },
        ],
      },
      {
        label: "Campaign Settings",
        href: "/docs/campaign-settings",
        children: [
          { label: "Schedule Email Delivery",         href: "/docs/campaign-settings/schedule-email-delivery" },
          { label: "Prospect Timezone Based Sending", href: "/docs/campaign-settings/prospect-timezone-sending" },
          { label: "Sending Holiday Calendar",        href: "/docs/campaign-settings/sending-holiday-calendar" },
          { label: "Unsubscribe Link/Text",           href: "/docs/campaign-settings/unsubscribe-link-text" },
          { label: "Track Opens/Clicks",              href: "/docs/campaign-settings/track-opens-clicks" },
          { label: "Content Settings",                href: "/docs/campaign-settings/content-settings" },
          { label: "Adding the Signature",            href: "/docs/campaign-settings/adding-signature" },
          { label: "Voicedrop",                       href: "/docs/campaign-settings/voicedrop" },
          { label: "Copy Existing Campaign",          href: "/docs/campaign-settings/copy-existing-campaign" },
          { label: "Send Test Email",                 href: "/docs/campaign-settings/send-test-email" },
          { label: "Email Formatting Options",        href: "/docs/campaign-settings/email-formatting-options" },
          { label: "Campaign Soft-Start",             href: "/docs/campaign-settings/campaign-soft-start" },
        ],
      },
      {
        label: "Preview & Start",
        href: "/docs/preview",
        children: [
          { label: "Editable Preview", href: "/docs/preview/editable-preview" },
        ],
      },
    ],
  },

  {
    section: "EMAIL DELIVERABILITY",
    items: [
      { label: "Email Throttling",             href: "/docs/email-deliverability/email-throttling" },
      { label: "Warmup AI Agent (WarmupHero)", href: "/docs/email-deliverability/warmup-ai-agent" },
      {
        label: "Email Validation Agent",
        href: "/docs/email-deliverability/email-validation-agent",
        children: [
          { label: "Force Send Emails To Invalid Marked Emails", href: "/docs/email-deliverability/email-validation-agent/force-send-invalid" },
        ],
      },
      { label: "ESP Matching", href: "/docs/email-deliverability/esp-matching" },
      {
        label: "Block List",
        href: "/docs/email-deliverability/block-list",
        children: [
          { label: "Global Block List",           href: "/docs/email-deliverability/block-list/global-block-list" },
          { label: "Add Prospects to Block List", href: "/docs/email-deliverability/block-list/add-prospects-to-block-list" },
          { label: "Domain In Blacklist",         href: "/docs/email-deliverability/block-list/domain-in-blacklist" },
        ],
      },
      { label: "Global Blacklist Monitoring AI Agent",        href: "/docs/email-deliverability/global-blacklist-monitoring" },
      { label: "Google Policy Update: Disable Open Tracking", href: "/docs/email-deliverability/google-policy-disable-open-tracking" },
      { label: "Custom Tracking Domain",                      href: "/docs/email-deliverability/custom-tracking-domain" },
      {
        label: "Spintax",
        href: "/docs/email-deliverability/spintax",
        children: [
          {
            label: "Spintax Best Practices",
            href: "/docs/email-deliverability/spintax/spintax-best-practices",
            children: [
              { label: "How to Leverage Spintax in 360airo", href: "/docs/email-deliverability/spintax/spintax-best-practices/leverage-spintax-360airo" },
            ],
          },
          { label: "Spintax Format", href: "/docs/email-deliverability/spintax/spintax-format" },
        ],
      },
      {
        label: "Inbox Rotation",
        href: "/docs/inbox-rotation",
        children: [
          { label: "Inbox Rotation Features", href: "/docs/inbox-rotation/inbox-rotation-features" },
          { label: "Assign Multiple Inboxes", href: "/docs/inbox-rotation/assign-multiple-inboxes" },
        ],
      },
    ],
  },

  {
    section: "SPF, DKIM, DMARC SETUP",
    items: [
      { label: "SPF, DKIM, DMARC Setup In Google Workspace",    href: "/docs/spf-dkim-dmarc/google-workspace" },
      { label: "SPF, DKIM, DMARC - Domain hosted on GoDaddy",   href: "/docs/spf-dkim-dmarc/godaddy" },
      { label: "SPF, DKIM, DMARC - Domain hosted on Namecheap", href: "/docs/spf-dkim-dmarc/namecheap" },
      { label: "SPF, DKIM, DMARC - Domain hosted on Hostgator", href: "/docs/spf-dkim-dmarc/hostgator" },
      { label: "DKIM Setup In SMTP Account",                     href: "/docs/spf-dkim-dmarc/dkim-smtp" },
      { label: "Setting Up SPF For Microsoft 365 Accounts",      href: "/docs/spf-dkim-dmarc/spf-microsoft-365" },
      { label: "Setting Up DKIM For Microsoft 365 Accounts",     href: "/docs/spf-dkim-dmarc/dkim-microsoft-365" },
    ],
  },

  {
    section: "LINKEDIN OUTREACH",
    items: [
      { label: "LinkedIn Outreach",                href: "/docs/linkedin-outreach/outreach" },
      { label: "LinkedIn Actions",                 href: "/docs/linkedin-outreach/actions" },
      { label: "LinkedIn Automation",              href: "/docs/linkedin-outreach/automation" },
      { label: "LinkedIn Semi-Automation",         href: "/docs/linkedin-outreach/semi-automation" },
      { label: "LinkedIn Outreach Best Practices", href: "/docs/linkedin-outreach/best-practices" },
    ],
  },

  {
    section: "INTEGRATIONS",
    items: [
      { label: "Steps for Using Webhooks",             href: "/docs/integrations/steps-for-using-webhooks" },
      { label: "HubSpot Integration",                  href: "/docs/integrations/hubspot-integration" },
      { label: "Salesforce Integration",               href: "/docs/integrations/salesforce-integration" },
      { label: "Zoho CRM Integration",                 href: "/docs/integrations/zoho-crm-integration" },
      { label: "Pipedrive Integration",                href: "/docs/integrations/pipedrive-integration" },
      { label: "Zapier",                               href: "/docs/integrations/zapier" },
      { label: "RB2B Integration",                     href: "/docs/integrations/rb2b-integration" },
      { label: "Clay Integration",                     href: "/docs/integrations/clay-integration" },
      {
        label: "Make.com Integration",
        href: "/docs/integrations/make-com-integration",
        children: [
          { label: "Integrate Gmail using Make.com", href: "/docs/integrations/make-com-integration/integrate-gmail-using-make" },
        ],
      },
      { label: "Integrate Monday.com using Zapier",    href: "/docs/integrations/integrate-monday-using-zapier" },
      { label: "Integrate Google Sheets using Zapier", href: "/docs/integrations/integrate-google-sheets-using-zapier" },
      { label: "Slack Integration",                    href: "/docs/integrations/slack-integration" },
      { label: "Calendly Integration",                 href: "/docs/integrations/calendly-integration" },
      { label: "CRM Integration FAQs",                 href: "/docs/integrations/crm-integration-faqs" },
    ],
  },

  {
    section: "PROSPECT MANAGEMENT",
    items: [
      { label: "Prospect Category",                href: "/docs/prospect-management/prospect-category" },
      { label: "Add Timezone to CSV File",         href: "/docs/prospect-management/add-timezone-to-csv" },
      { label: "Duplicate Prospect Detection",     href: "/docs/prospect-management/duplicate-prospect-detection" },
      { label: "Prospect Filters",                 href: "/docs/prospect-management/prospect-filters" },
      { label: "Prospect History/Timeline",        href: "/docs/prospect-management/prospect-history-timeline" },
      { label: "Prospect Actions: Reply Handling", href: "/docs/prospect-management/prospect-actions-reply-handling" },
      { label: "Change Prospect Ownership",        href: "/docs/prospect-management/change-prospect-ownership" },
      { label: "Assign Tags to Prospects",         href: "/docs/prospect-management/assign-tags-to-prospects" },
    ],
  },

  {
    section: "CAMPAIGN INBOX",
    items: [
      { label: "Campaign Inbox",           href: "/docs/campaign-inbox/campaign-inbox" },
      { label: "Sentiment Analysis",       href: "/docs/campaign-inbox/sentiment-analysis" },
      { label: "Task Creation from Inbox", href: "/docs/campaign-inbox/task-creation-from-inbox" },
    ],
  },

  {
    section: "BUILD LEAD LIST",
    items: [
      { label: "Gojiberry.ai Integration", href: "/docs/build-lead-list/gojiberry-ai-integration" },
    ],
  },

  {
    section: "COLD CALLING OUTREACH",
    items: [
      { label: "Calling",                                href: "/docs/cold-calling-outreach/calling" },
      { label: "Making Calls Through 360airo",           href: "/docs/cold-calling-outreach/making-calls-through-360airo" },
      { label: "Other Calling Functionalities",          href: "/docs/cold-calling-outreach/other-calling-functionalities" },
      { label: "Countries with No Calling Restrictions", href: "/docs/cold-calling-outreach/countries-no-calling-restrictions" },
      { label: "Call Recording",                         href: "/docs/cold-calling-outreach/call-recording" },
      { label: "Call Disposition Agent",                 href: "/docs/cold-calling-outreach/call-disposition-agent" },
      { label: "360airo Calling FAQs",                   href: "/docs/cold-calling-outreach/360airo-calling-faqs" },
    ],
  },

  {
    section: "TASKS",
    items: [
      { label: "Manage Multichannel Tasks",   href: "/docs/tasks/manage-multichannel-tasks" },
      { label: "Run Multichannel Daily Task", href: "/docs/tasks/run-multichannel-daily-task" },
    ],
  },

  {
    section: "PERSONALIZATION",
    items: [
      {
        label: "A/B Testing in 360airo",
        href: "/docs/personalization/ab-testing-360airo",
        children: [
          {
            label: "A/B Testing",
            href: "/docs/personalization/ab-testing-360airo/ab-testing",
            children: [
              { label: "Pause A/B Testing Variant", href: "/docs/personalization/ab-testing-360airo/ab-testing/pause-ab-testing-variant" },
            ],
          },
        ],
      },
      {
        label: "Merge Tag",
        href: "/docs/personalization/merge-tag",
        children: [
          { label: "Create & Map Merge Tags", href: "/docs/personalization/merge-tag/create-map-merge-tags" },
          { label: "Conditional Merge Tags",  href: "/docs/personalization/merge-tag/conditional-merge-tags" },
          { label: "Missing Merge Tags",      href: "/docs/personalization/merge-tag/missing-merge-tags" },
          { label: "Campaigns FAQ",           href: "/docs/personalization/merge-tag/campaigns-faq" },
        ],
      },
    ],
  },

  {
    section: "AI AUTOMATION",
    items: [
      {
        label: "AI Automation Agents",
        href: "/docs/ai-automation/ai-automation-agents",
        children: [
          { label: "AI Sentiment Classifier Agent",          href: "/docs/ai-automation/ai-automation-agents/ai-sentiment-classifier-agent" },
          { label: "Out-of-Office Detection & Rescheduling", href: "/docs/ai-automation/ai-automation-agents/out-of-office-detection" },
        ],
      },
      { label: "AI Response Agent",        href: "/docs/ai-automation/ai-response-agent" },
      { label: "Using Workflow Automation", href: "/docs/ai-automation/using-workflow-automation" },
    ],
  },

  {
    section: "REPORTS",
    items: [
      {
        label: "Reports",
        href: "/docs/reports/reports",
        children: [
          { label: "Campaign and Account Based Reports", href: "/docs/reports/reports/campaign-account-based-reports" },
        ],
      },
      { label: "Progress Bar",                 href: "/docs/reports/progress-bar" },
      { label: "Track Email Opens and Clicks", href: "/docs/reports/track-email-opens-clicks" },
      { label: "Email Reports",                href: "/docs/reports/email-reports" },
      { label: "Types Of Campaign Reports",    href: "/docs/reports/types-of-campaign-reports" },
      { label: "Multichannel Reports",         href: "/docs/reports/multichannel-reports" },
    ],
  },

  {
    section: "LEADFINDER",
    items: [
      { label: "Airo LeadFinder", href: "/docs/leadfinder/airo-leadfinder" },
    ],
  },

  {
    section: "BILLING",
    items: [
      { label: "Change Subscription Plan", href: "/docs/billing/change-subscription-plan" },
      { label: "Billing FAQs",             href: "/docs/billing/billing-faqs" },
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
      { label: "Suspended Campaigns",            href: "/docs/troubleshoot/suspended-campaigns" },
    ],
  },

  {
    section: "GUIDES AND CHEATSHEETS",
    items: [
      { label: "Best Practices for Cold Emailing",      href: "/docs/guides-and-cheatsheets/best-practices-cold-emailing" },
      { label: "Open Rate Cheat Sheet",                 href: "/docs/guides-and-cheatsheets/open-rate-cheat-sheet" },
      { label: "Bounce Rate Cheat Sheet",               href: "/docs/guides-and-cheatsheets/bounce-rate-cheat-sheet" },
      { label: "Reply Rate Cheat Sheet",                href: "/docs/guides-and-cheatsheets/reply-rate-cheat-sheet" },
      { label: "Common Spam-Trigger Words",             href: "/docs/guides-and-cheatsheets/common-spam-trigger-words" },
      { label: "Avoid Spam Cheat Sheet",                href: "/docs/guides-and-cheatsheets/avoid-spam-cheat-sheet" },
      { label: "Restart Campaign Paused Guide",         href: "/docs/guides-and-cheatsheets/restart-campaign-paused-guide" },
      { label: "New Campaign Review Guide",             href: "/docs/guides-and-cheatsheets/new-campaign-review-guide" },
      { label: "Cheat Sheet: Human-Like Sending",       href: "/docs/guides-and-cheatsheets/cheat-sheet-human-like-sending" },
      { label: "Cheat Sheet: Bounce Shield",            href: "/docs/guides-and-cheatsheets/cheat-sheet-bounce-shield" },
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
    section: "TEAM MANAGEMENT",
    items: [
      { label: "Managing Teams",                  href: "/docs/team-management/managing-teams" },
      { label: "Adding Members To Your Team",     href: "/docs/team-management/adding-members-to-team" },
      { label: "Changing Team Name (Non-Agency)", href: "/docs/team-management/changing-team-name-non-agency" },
      { label: "Roles & Permissions",             href: "/docs/team-management/roles-permissions" },
      { label: "2-Factor Authentication",         href: "/docs/team-management/2-factor-authentication" },
    ],
  },

  {
    section: "AGENCY MANAGEMENT",
    items: [
      {
        label: "Managing Agency",
        href: "/docs/agency-management/managing-agency",
        children: [
          { label: "Adding A New Client To Your Agency Account",          href: "/docs/agency-management/managing-agency/adding-new-client" },
          { label: "Inviting Team Members To Manage A Client's Campaign", href: "/docs/agency-management/managing-agency/inviting-team-members-manage-client" },
          { label: "Switching Between Teams",                             href: "/docs/agency-management/managing-agency/switching-between-teams" },
          { label: "Changing Team Name (Agency)",                         href: "/docs/agency-management/managing-agency/changing-team-name-agency" },
        ],
      },
      {
        label: "Agency Team Permissions",
        href: "/docs/agency-management/agency-team-permissions",
        children: [
          { label: "Enable/Disable Teams",  href: "/docs/agency-management/agency-team-permissions/enable-disable-teams" },
          { label: "Edit Role Of A Member", href: "/docs/agency-management/agency-team-permissions/edit-role-of-a-member" },
          { label: "Edit Role Permissions", href: "/docs/agency-management/agency-team-permissions/edit-role-permissions" },
        ],
      },
    ],
  },

  // ── Last section — visible only when scrolled to the very bottom ──────────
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
          {open
            ? <ChevronDown className="w-3 h-3 flex-shrink-0" />
            : <ChevronRight className="w-3 h-3 flex-shrink-0" />}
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
          {open
            ? <ChevronDown className="w-4 h-4 flex-shrink-0" />
            : <ChevronRight className="w-4 h-4 flex-shrink-0" />}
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
      {/* pb-10 gives the breathing room below 360AIRO CREDITS at scroll end */}
      <nav className="px-3 py-5 pb-10 space-y-6">
        {sidebarData.map((group, index) => (
          <div key={group.section}>
            {/* Divider line above 360AIRO CREDITS to visually separate it */}
            {index === sidebarData.length - 1 && (
              <div className="border-t border-slate-200 dark:border-slate-700/60 mb-6" />
            )}
            <p className="text-xs font-semibold uppercase tracking-widest px-3 mb-2
              text-slate-400 dark:text-slate-500">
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