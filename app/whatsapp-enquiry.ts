export const WHATSAPP_NUMBER = "971585414999";

export function enquiryUrl(lines: string[]) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function briefLines(intent: "buy" | "sell", data: FormData, source: string) {
  const field = (name: string) => String(data.get(name) || "").trim() || "To discuss";
  return [
    intent === "sell"
      ? "Hello Mark & Alice, I would like a confidential pricing consultation for my property."
      : "Hello Mark & Alice, please help me build a shortlist of Dubai villas or waterfront homes.",
    `Name: ${field("name")}`,
    `Phone: ${field("phone")}`,
    `Community: ${field("community")}`,
    `${intent === "sell" ? "Asking expectation" : "Budget"}: ${field("budget")}`,
    `Timing: ${field("timing")}`,
    intent === "sell" ? `Property status: ${field("status")}` : `Funding: ${field("funding")}`,
    `Details: ${field("details")}`,
    `Source: ${source}`,
  ];
}
