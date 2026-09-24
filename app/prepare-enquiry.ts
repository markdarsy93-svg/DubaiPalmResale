export function prepareEnquiry(message: string) {
  try {
    sessionStorage.setItem("ma-enquiry-draft", message.slice(0, 6000));
    window.location.assign("/contact?draft=1");
  } catch {
    window.location.assign("/contact");
  }
}
