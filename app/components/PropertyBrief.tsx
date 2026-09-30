import EnquiryForm from "./EnquiryForm";
export function PropertyBrief({ intent }: { intent: "buy" | "sell" }) {
  const seller = intent === "sell";
  return <section className="contact section propertyBrief" id="private-brief" aria-labelledby="brief-title"><div className="contactGrid shell"><div><p className="eyebrow light">{seller ? "For villa owners" : "Your private search"}</p><h2 id="brief-title">{seller ? "What could your villa achieve?" : "A shortlist shaped around you."}</h2><p>{seller ? "Share your community, villa type and timing. We will discuss comparable sales, competing stock and your payment position before proposing a pricing strategy." : "Tell us your preferred address, budget and timing. Start a conversation with Mark & Alice about the homes that fit your plans."}</p>{seller && <p>Palm Jebel Ali owners: include your frond, amount paid and next instalment in your brief.</p>}</div><EnquiryForm intent={intent} /></div></section>;
}
