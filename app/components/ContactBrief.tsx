"use client";
import {useEffect,useState} from "react";
export default function ContactBrief({initial,draft}:{initial:string;draft:boolean}){
  const [message,setMessage]=useState(initial);const [notice,setNotice]=useState("");
  useEffect(()=>{if(draft){try{setMessage(sessionStorage.getItem("ma-enquiry-draft")||"");}catch{setNotice("Your saved brief could not be loaded. You can write it below.");}}},[draft]);
  async function copy(){try{await navigator.clipboard.writeText(message);setNotice("Brief copied. It has not been sent.");}catch{setNotice("Select the text above and copy it using your device’s copy command.");}}
  function clear(){setMessage("");try{sessionStorage.removeItem("ma-enquiry-draft");}catch{}setNotice("Your saved brief has been cleared.");}
  return <div className="contactBrief"><label htmlFor="contact-brief">Your property brief</label><textarea id="contact-brief" value={message} onChange={e=>{setMessage(e.target.value);setNotice("");}} maxLength={6000} rows={9} placeholder="Tell us about the home you have in mind…"/><p>This brief has not been sent. Keep it beside you when you call, or copy it for your records.</p><div><button className="button dark" onClick={copy} disabled={!message.trim()}>Copy my brief</button><button className="textLink" onClick={clear}>Clear brief</button></div><p role="status">{notice}</p></div>;
}
