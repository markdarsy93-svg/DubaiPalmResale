"use client";
import { useEffect, useState } from "react";
import EnquiryForm from "./EnquiryForm";
export default function ContactBrief({ initial, draft, intent }: { initial: string; draft: boolean; intent?: "price-list" }) {
  const [message, setMessage] = useState(initial);
  useEffect(() => { if (draft) { try { setMessage(sessionStorage.getItem("ma-enquiry-draft") || initial); } catch {} } }, [draft, initial]);
  return <EnquiryForm key={message} initialMessage={message} intent={intent} initialCommunity={intent === "price-list" ? "Palm Jebel Ali — Frond F" : ""} />;
}
