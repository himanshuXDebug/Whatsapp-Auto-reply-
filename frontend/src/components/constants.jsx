export const MODES = [
  {
    value: "text",
    label: "Text AI",
    desc: "Replies to incoming messages with AI-generated text responses",
    emoji: "💬",
    disabled: false,
  },
  {
    value: "image",
    label: "Image Reply",
    desc: "Responds with AI-generated images (server must support vision)",
    emoji: "🖼️",
    disabled: true,
  },
  {
    value: "both",
    label: "Both Modes",
    desc: "Combines text AI and image replies for full automation coverage",
    emoji: "⚡",
    disabled: true,
  },
];

export const NAV = [
  { id: "control",   label: "Bot Control", icon: "⚙️", avail: true  },
  { id: "analytics", label: "Analytics",   icon: "📊", avail: false },
  { id: "messages",  label: "Messages",    icon: "💬", avail: false },
  { id: "settings",  label: "Settings",    icon: "🔧", avail: false },
  { id: "logs",      label: "Logs",        icon: "📄", avail: false },
];

let _tid = 0;
export const nextId = () => ++_tid;

export const timestamp = () =>
  new Date().toLocaleTimeString("en-US", {
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });