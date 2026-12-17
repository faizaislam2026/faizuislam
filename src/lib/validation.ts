export type ContactInput = { name: string; email: string; subject: string; service: string; message: string; website?: string };
export function validate(d: Partial<ContactInput>): string | null {
  const s = (v: unknown, max: number) => typeof v === "string" && v.trim().length > 0 && v.length <= max;
  if (!s(d.name, 100)) return "Invalid name";
  if (!s(d.email, 200) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email!)) return "Invalid email";
  if (!s(d.subject, 150)) return "Invalid subject";
  if (typeof d.service !== "string" || d.service.length > 100) return "Invalid service";
  if (!s(d.message, 5000) || d.message!.trim().length < 10) return "Message too short";
  return null;
}
export const esc = (v: string) => v.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
