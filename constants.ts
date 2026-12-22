import type { ContactSettings } from "./types";

export const COLORS = {
  primary: "#9066C1",
  primaryDark: "#7C56A9",
  primaryAccent: "#8C67B2",
  primaryInk: "#5F4383",
  primaryMuted: "#75539B",
  available: "#059669",
  availableDark: "#047857",
  availableSurface: "#ECFDF5",
  availableHover: "#D1FAE5",
  availableOutline: "#A7F3D0",
  unavailable: "#DC2626",
  unavailableDark: "#B91C1C",
  unavailableSurface: "#FEF2F2",
  unavailableOutline: "#FECACA",
  action: "#111827",
  actionHover: "#000000",
  secondary: "#FFFFFF",
  text: "#4A4A4A",
  background: "#FCF9FE",
  shell: "#FFFFFF",
  shellSubtle: "#F9FAFB",
  shellSoft: "#F3F4F6",
  surface: "#F3EDF9",
  surfaceAlt: "#F7F2FB",
  surfaceSubtle: "#F1EAF8",
  surfaceHighlight: "#F5EFFB",
  surfaceDeep: "#EEE5F8",
  inkStrong: "#1F2937",
  ink: "#374151",
  inkSoft: "#4B5563",
  inkMuted: "#6B7280",
  inkSubtle: "#9CA3AF",
  inkFaint: "#D1D5DB",
  line: "#E5E7EB",
  lineSubtle: "#F3F4F6",
  outline: "#E8DBF4",
  outlineSoft: "#E9DEF5",
  outlineStrong: "#E6D8F4",
};

const hexToRgbChannels = (hex: string) => {
  const normalized = hex.replace("#", "");
  const value =
    normalized.length === 3
      ? normalized
          .split("")
          .map((char) => char + char)
          .join("")
      : normalized;

  const red = Number.parseInt(value.slice(0, 2), 16);
  const green = Number.parseInt(value.slice(2, 4), 16);
  const blue = Number.parseInt(value.slice(4, 6), 16);

  return `${red} ${green} ${blue}`;
};

export const COLOR_VARIABLES = {
  "--color-brand": hexToRgbChannels(COLORS.primary),
  "--color-brand-dark": hexToRgbChannels(COLORS.primaryDark),
  "--color-brand-accent": hexToRgbChannels(COLORS.primaryAccent),
  "--color-brand-ink": hexToRgbChannels(COLORS.primaryInk),
  "--color-brand-muted": hexToRgbChannels(COLORS.primaryMuted),
  "--color-available": hexToRgbChannels(COLORS.available),
  "--color-available-dark": hexToRgbChannels(COLORS.availableDark),
  "--color-available-surface": hexToRgbChannels(COLORS.availableSurface),
  "--color-available-hover": hexToRgbChannels(COLORS.availableHover),
  "--color-available-outline": hexToRgbChannels(COLORS.availableOutline),
  "--color-unavailable": hexToRgbChannels(COLORS.unavailable),
  "--color-unavailable-dark": hexToRgbChannels(COLORS.unavailableDark),
  "--color-unavailable-surface": hexToRgbChannels(COLORS.unavailableSurface),
  "--color-unavailable-outline": hexToRgbChannels(COLORS.unavailableOutline),
  "--color-action": hexToRgbChannels(COLORS.action),
  "--color-action-hover": hexToRgbChannels(COLORS.actionHover),
  "--color-app-text": hexToRgbChannels(COLORS.text),
  "--color-app-background": hexToRgbChannels(COLORS.background),
  "--color-shell": hexToRgbChannels(COLORS.shell),
  "--color-shell-subtle": hexToRgbChannels(COLORS.shellSubtle),
  "--color-shell-soft": hexToRgbChannels(COLORS.shellSoft),
  "--color-surface": hexToRgbChannels(COLORS.surface),
  "--color-surface-alt": hexToRgbChannels(COLORS.surfaceAlt),
  "--color-surface-subtle": hexToRgbChannels(COLORS.surfaceSubtle),
  "--color-surface-highlight": hexToRgbChannels(COLORS.surfaceHighlight),
  "--color-surface-deep": hexToRgbChannels(COLORS.surfaceDeep),
  "--color-ink-strong": hexToRgbChannels(COLORS.inkStrong),
  "--color-ink": hexToRgbChannels(COLORS.ink),
  "--color-ink-soft": hexToRgbChannels(COLORS.inkSoft),
  "--color-ink-muted": hexToRgbChannels(COLORS.inkMuted),
  "--color-ink-subtle": hexToRgbChannels(COLORS.inkSubtle),
  "--color-ink-faint": hexToRgbChannels(COLORS.inkFaint),
  "--color-line": hexToRgbChannels(COLORS.line),
  "--color-line-subtle": hexToRgbChannels(COLORS.lineSubtle),
  "--color-outline": hexToRgbChannels(COLORS.outline),
  "--color-outline-soft": hexToRgbChannels(COLORS.outlineSoft),
  "--color-outline-strong": hexToRgbChannels(COLORS.outlineStrong),
} as const;

export const CONTACT_INFO: ContactSettings = {
  address: "Almiron 5496, Montevideo, Uruguay",
  whatsapp: "59895542465",
  instagram: "@enarmonia_estetica_y_salud",
  email: "enarmonia.estetica.salud@gmail.com",
  showAddress: true,
  showWhatsapp: true,
  showInstagram: false,
  showEmail: true,
};

export const EMAIL_CONFIG = {
  SERVICE_ID: "default_service",
  TEMPLATE_ID: "template_enarmonia",
  PUBLIC_KEY: "TU_PUBLIC_KEY",
  OWNER_EMAIL: CONTACT_INFO.email,
};

export const LOGO_URL =
  "https://raw.githubusercontent.com/StackBlitz-User-Assets/beauty-center-logo/main/logo.png";

export const BACKEND_URL =
  import.meta.env.VITE_BACKEND_URL || "https://enarmonia-backend.vercel.app"; // URL del backend, configurable vía variable de entorno

export const MP_SURCHARGE_PERCENT = 8.73;

export const TRANSFER_DUE_HOURS = 4;

export const DEFAULT_SCHEDULE = {
  weekdays: {
    enabled: true,
    startTime: "09:00",
    endTime: "19:00",
    slotIntervalMinutes: 60,
    breaks: [{ start: "12:00", end: "14:00" }],
  },
  saturday: {
    enabled: false,
    startTime: "09:00",
    endTime: "13:00",
    slotIntervalMinutes: 60,
    breaks: [],
  },
  sunday: {
    enabled: false,
    startTime: "09:00",
    endTime: "13:00",
    slotIntervalMinutes: 60,
    breaks: [],
  },
};

export const TRANSFER_BANK_INFO = {
  bank: "BROU",
  accountType: "Caja de ahorro pesos",
  accountNumber: "110236529-00001",
  holder: "Victory Gym",
};

export const BOOKING_POLICY_MESSAGES = {
  reschedule:
    "Cada reserva admite un único cambio de fecha y horario. Si no puedes asistir al turno reprogramado, la sesión será considerada como utilizada y no podrá recuperarse.",
  lateArrival:
    "Se otorga una tolerancia máxima de 15 minutos de atraso. En caso de llegar dentro de ese plazo, el tiempo perdido será descontado de la duración de la sesión para no afectar los turnos siguientes. Transcurridos más de 15 minutos de atraso, el turno se considerará como realizado y la sesión se dará por utilizada. Agradecemos tu comprensión y colaboración para poder ofrecer un servicio de calidad a todos nuestros pacientes.",
  cancellations:
    "Las cancelaciones y o reprogramaciones se solicitan por Whatsapp y requieren 24 horas o más de anticipación.",
};
