export function enquiryDatabase(env: { DB?: D1Database }) {
  if (!env.DB) throw new Error("Enquiry database unavailable");
  return env.DB;
}
