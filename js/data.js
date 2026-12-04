/*
 * data.js
 * Dominic Caulfield-Duverger
 * Oct 9, 2026
 *
 * All the text on the site lives in here. main.js reads PORTFOLIO and
 * builds the page from it, so most updates should only touch this file.
 *
 * To add a job/project/skill, copy an existing entry and edit it.
 * To add a whole new section, see the note at the top of main.js.
 */

const PORTFOLIO = {

  // ---- Profile ----
  // Used in the header, About, Contact and the nav initials.
  profile: {
    name: "Dominic Caulfield-Duverger",
    title: "IT Deployment · Technical Support · Software Development",

    // location: "City, ST",   // uncomment to show it next to the title

    email: "dominic.cauduverger@gmail.com",

    // shown under the tagline and in Contact. empty url = hidden
    socials: [
      { label: "GitHub",   url: "https://github.com/Daycdom" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/dominic-caulfield-duverger-44265a18a" },
    ],

    tagline:
      "Deploying and supporting enterprise and POS devices at scale, and building software and self-hosted infrastructure on the side.",

    summary:
      "IT deployment and technical support professional experienced in leading enterprise device " +
      "rollouts for Fortune 500, financial, and government clients, and troubleshooting hardware, " +
      "software, and network issues. Skilled in Linux, Windows, Autopilot, and technician training. " +
      "I also develop software in Python and C++, backed by an A.S. in Computer Science.",

    // the stat boxes in About (4 fits on one row)
    // Most meaningful first. About four show at once on desktop (two on a
    // phone); the rest scroll sideways.
    highlights: [
      { value: "50,000+", label: "Devices across projects led" },
      { value: "40",      label: "Projects led" },
      { value: "15%",     label: "Avg. throughput gain" },
      { value: "80/day",  label: "POS devices provisioned" },
      { value: "25+",     label: "Custom PCs built" },
      { value: "A.S.",    label: "Computer Science" },
    ],
  },


  // ---- Sections ----
  // Order here = order on the page and in the nav.
  // id has to match a renderer in main.js. Set enabled: false to hide one.
  // collapsed: true starts the section closed (click the heading to open).
  sections: [
    { id: "about",      label: "About",      enabled: true },
    { id: "projects",   label: "Projects",   enabled: true },
    { id: "experience", label: "Experience", enabled: true },
    { id: "skills",     label: "Skills",     enabled: true },
    { id: "education",  label: "Education",  enabled: true },
    { id: "contact",    label: "Contact",    enabled: true },
  ],


  // ---- GitHub ----
  // The "Public repos" panel at the bottom of Projects pulls these live
  // from GitHub's API, so a new public repo shows up on its own.
  // Private ones never do.
  github: {
    user: "Daycdom",
    hideForks: true,
    exclude: [],   // repo names to leave out, e.g. ["old-test-repo"]

    // hide any repo whose name starts with one of these (case sensitive).
    // "CS" = university coursework
    excludePrefixes: ["CS"],
  },


  // ---- Projects ----
  // Each one is a card. A new category automatically gets a filter button.
  // details only show when you click "Details" on the card.
  // links is for anything extra, e.g. [{ label: "Demo", url: "https://..." }]
  //
  // Once a project's repo is public, add its repo name:
  //   repo: "my-repo-name",
  // That puts a GitHub link in the card's Details and takes the repo out
  // of the Public repos section so it isn't listed twice.
  //
  // A bigger project can have parts: [...] (name, description, stack,
  // details). Each one shows as its own small card inside Details.
  //
  // Code that's staying private can set privateNote: "..." to replace the
  // default "Source code is private for now" line on its repo slot.
  //
  // Order: most impressive first. Repo cards follow the same order since
  // they sit inside their project.
  projects: [
    {
      name: "Boutique Storefront & Seller Studio",
      category: "Software",
      status: "In development",
      stack: ["JavaScript", "Cloudflare Workers", "D1 (SQL)", "Stripe", "Shippo", "Gemini API"],
      description:
        "Full-stack shop and back-office for a one-person vintage resale business: AI-assisted " +
        "listings, cross-posting help, checkout with automatic shipping labels, and a fully themeable storefront.",
      details: [
        "Built for a real small seller as a cheaper, more flexible alternative to a monthly-fee shop platform.",
        "Every customer-facing feature ships switched off, so the owner turns each one on from the studio when ready.",
        "Security first: parameterized SQL throughout, CSRF/same-origin checks, rate limits and lockouts, encrypted stored keys, security headers, and a written review on every change.",
        "Proof (private repo, Nov 29 - Dec 4, 2026): 37 pull requests, 28 merged; 130+ commits; ~30,000 lines added across ~200 files.",
      ],
      links: [
        { label: "Ask for a code walkthrough", url: "mailto:dominic.cauduverger@gmail.com?subject=Boutique%20project%20code%20walkthrough" },
        // { label: "Live site", url: "" },   // add once it launches
      ],
      repo: "Moniques-botique",
      privateNote: "Private client code. Walkthrough or read-only access on request",

      parts: [
        {
          name: "Listing Studio & AI Autofill",
          description: "Owner-only studio for creating and managing listings, with AI that reads every photo and drafts the listing.",
          stack: ["Gemini API", "Cloudflare R2", "Vanilla JS"],
          details: [
            "Sends up to 8 photos server-side to Gemini to suggest title, description, brand, size, category and price; never overwrites typed fields, and each fill can be undone.",
            "Drafts, bulk actions, photo reorder and cover pick, sold history, and resized grid copies for fast pages.",
            "Handles varied stock (clothing, accessories, makeup, electronics) with editable listing types.",
          ],
        },
        {
          name: "Cross-Posting Assist",
          description: "Keeps the site as the source of truth and helps post the same piece to other resale marketplaces.",
          stack: ["eBay API", "Etsy API", "Cron Worker"],
          details: [
            "Researched which marketplaces allow listing by API (only eBay and Etsy) and built copy-ready posting kits for the rest instead of ToS-breaking bots.",
            "A scheduled Worker checks linked listings every 15 minutes and alerts the owner by email, text or web push when a piece sells elsewhere.",
            "Generates Instagram images with optional QR codes and printable price tags, all client-side.",
          ],
        },
        {
          name: "Checkout, Orders & Shipping",
          description: "Hosted checkout with labels bought automatically on payment, and an orders board to pack and ship.",
          stack: ["Stripe Checkout", "Shippo", "Webhooks"],
          details: [
            "Shipping by flat fee, weight, or seller-paid, with per-piece overrides, Priority upgrade, and local pickup.",
            "Race-safe checkout: first paid order wins and late duplicates are refunded automatically.",
            "Make-an-offer with automatic limits, holds, favorites and waitlist, a shopping bag with a bundle deal, returns, and packing slips.",
          ],
        },
        {
          name: "Design System & Themes",
          description: "Flowery mid-century design system the owner can restyle without touching code.",
          stack: ["CSS (OKLCH)", "Design Tokens", "Motion"],
          details: [
            "OKLCH color tokens with a layered dark mode, accessible touch targets, and motion rules for every interaction.",
            "10 curated palettes, a palette mixer, background photo library with palette suggestions, and decoration styles with color pickers.",
            "Shop name, announcement bar, about, links and policies are all editable from the studio.",
          ],
        },
        {
          name: "Sign-In & Security",
          description: "Owner sign-in with optional two-step verification and encrypted service settings.",
          stack: ["TOTP 2FA", "AES-GCM", "PBKDF2"],
          details: [
            "Authenticator-app 2FA with recovery codes and escalating lockouts on wrong codes.",
            "Service API keys managed from the studio, encrypted at rest, with a re-entered password to change them.",
          ],
        },
      ],
    },

    {
      name: "Self-Hosted Homelab",
      category: "Infrastructure",
      status: "Running",
      stack: ["Proxmox", "Docker", "Tailscale", "Linux"],
      description:
        "Proxmox host running 5+ concurrent services, reached through a VPS relay that hides the home IP.",
      details: [],
      links: [],
      // repo: "",

      parts: [
        {
          name: "Proxmox Host",
          description: "Runs 5+ concurrent services, including game servers, Pi-hole, and Nginx Proxy Manager.",
          stack: ["Proxmox", "Docker", "LXC"],
          details: [
            "Isolates services in their own containers so each can be updated or rebuilt independently.",
            "Runs network-wide DNS filtering with Pi-hole and reverse proxying with Nginx Proxy Manager.",
            "Hosts this site in a dedicated Debian container.",
          ],
        },
        {
          name: "Networking & VPS Relay",
          description: "Home network with subnetting, firewalls, and VPN access, reachable from outside only through Cloudflare DNS and a VPS relay (Tailscale, iptables NAT) that hides the home IP.",
          stack: ["Tailscale", "iptables", "Cloudflare DNS", "Caddy", "Subnetting", "Firewalls"],
          details: [
            "Routes public traffic to a VPS and relays it home over Tailscale, with no ports opened on the home router.",
            "Forwards game server ports through the tunnel with iptables NAT, with all other inbound traffic dropped.",
            "Terminates HTTPS with Caddy on the VPS and proxies web traffic to the homelab.",
            "Provides remote access to the LAN through a Tailscale subnet router, with firewall rules separating home devices from public-facing services.",
          ],
        },
        {
          name: "Game Servers",
          description: "Dedicated game servers, administered with port forwarding, firewall configuration, and performance monitoring.",
          stack: ["Linux", "iptables", "Monitoring"],
          details: [
            "Hosts Minecraft and Palworld servers.",
            "Exposes only each game's port, forwarded through the VPS relay instead of open home ports.",
          ],
        },
      ],
    },

    {
      name: "Sidelight",
      category: "Software",
      status: "In development",
      stack: ["Python", "OCR", "LLM APIs", "Ollama"],
      description:
        "Privacy-first AI desktop assistant that reads a chosen window, redacts sensitive data on-device, and gives real-time suggestions from Claude, ChatGPT, or local models.",
      details: [
        "Reads only the one approved window with OCR, discarding images right after text extraction.",
        "Redacts sensitive data on-device before any cloud call, with no telemetry and nothing saved unless turned on.",
        "Splits into standalone Python packages for screen reading, redaction, model routing with spend caps, and voice.",
      ],
      links: [],
      repo: "sidelight",
    },

    {
      name: "2D Farming & Town-Builder RPG",
      category: "Game Dev",
      status: "In development",
      stack: ["C++", "Godot Engine", "Pixel Art"],
      description:
        "2D pixel-art farming and town-building RPG with entity systems and game-state management.",
      details: [
        "Built in the Godot Engine with C++.",
        "Manages game state, entity systems, and rendering across multiple subsystems.",
      ],
      links: [],
      // repo: "",
    },

    {
      name: "Custom PC Builds",
      category: "Hardware",
      status: "25+ systems",
      stack: ["Hardware", "OS Setup", "Troubleshooting"],
      description:
        "Built and advised on 25+ custom PCs, from component selection through OS setup and troubleshooting.",
      details: [
        "Selected components to fit each build's budget and workload.",
        "Handled assembly, OS setup, drivers, and troubleshooting through to a working system.",
      ],
      links: [],
      // repo: "",
    },
  ],


  // ---- Experience ----
  // Newest first. location is optional.
  experience: [
    {
      role: "IT Deployment & RMA Technician (Contract)",
      company: "Castles Technology (via iStaff)",
      location: "Kennesaw, GA",
      start: "Oct 2026",
      end: "Present",
      points: [
        "Provision 80 Linux/Android POS devices a day on average: custom Linux, OS/BIOS/firmware, apps/plugins, and key injection.",
        "Diagnose hardware faults and replace failed components on RMA devices, tracking each RMA in Jira.",
        "Troubleshoot software and network issues, and complete hardware installs and repairs.",
      ],
    },

    {
      role: "Lead Configuration Technician",
      company: "EbryIT, Inc.",
      location: "Kennesaw, GA",
      start: "Jul 2025",
      end: "Oct 2026",
      points: [
        "Led teams of up to 20 on 40 projects, 10+ of them at 1,000–15,000 devices, for Fortune 500, financial, and government clients.",
        "Led projects totaling 50,000+ devices, from routine imaging and Autopilot to advanced hardware and firmware work.",
        "Served as the escalation point for hardware, software, and network issues across the deployment team.",
        "Improved project throughput 15% on average by refining workflows before scaling up.",
        "Trained technicians on imaging workflows, BIOS configuration, device enrollment, and troubleshooting, preparing 2 of them for lead roles.",
        "Coordinated IT asset tracking and inventory accuracy across concurrent projects.",
      ],
    },

    {
      role: "Sales Associate",
      company: "Best Buy",
      location: "Dartmouth, MA",
      start: "Oct 2020",
      end: "Feb 2021",
      points: [
        "Advised customers on consumer electronics and technology products.",
        "Supported inventory management for tech equipment in a high-volume retail setting.",
      ],
    },
  ],

  // smaller stuff listed under the timeline ([] hides it)
  otherExperience: [
    "Woodworking Assistant, Flower Window Boxes (2025)",
    "Delivery Driver, DoorDash (2020–2025)",
  ],


  // ---- Skills ----
  skills: [
    {
      group: "Operating Systems & Administration",
      items: ["Linux (CLI)", "Windows 10/11", "Microsoft 365", "Active Directory", "Windows Autopilot", "Server Administration"],
    },
    {
      group: "Networking",
      items: ["TCP/IP", "DHCP", "DNS", "VPN", "Firewalls", "System Hardening", "Tailscale", "iptables", "Cable Routing & Termination"],
    },
    {
      group: "Deployment & Hardware",
      items: ["Device Provisioning & Enrollment", "BIOS/Firmware Updates", "BIOS/OS Imaging", "POS Systems", "PC Builds", "Server Setup", "Repair", "Troubleshooting"],
    },
    {
      group: "Tools & Virtualization",
      items: ["Git", "GitHub", "Jira", "Docker", "Shell Scripting", "SSH", "Proxmox", "LXC"],
    },
    {
      group: "Programming",
      items: ["Python", "C++", "C", "Java", "C#", "JavaScript", "HTML", "CSS", "SQL"],
    },
  ],


  // ---- Education / certs ----
  education: [
    {
      degree: "Associate of Science in Computer Science",
      school: "Southern New Hampshire University",
      date: "2022–2024",
    },
  ],

  certifications: [
    { name: "CompTIA A+", status: "In progress" },
  ],
};
