"use client";
import { FormEvent, useState } from "react";
import { ArrowUpRight } from "lucide-react";
export default function BookingForm() {
  const [status,setStatus]=useState(""); const [busy,setBusy]=useState(false);
  async function submit(e:FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setStatus("");
    const form=e.currentTarget; const payload=Object.fromEntries(new FormData(form).entries());
    try {
      const response=await fetch(`${process.env.NEXT_PUBLIC_API_URL||"http://localhost:3001"}/api/book`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
      const data=await response.json(); if(!response.ok) throw new Error(data.error||"Unable to send request.");
      setStatus("Thank you. Your viewing request has been sent."); form.reset();
    } catch(err) { setStatus(err instanceof Error?err.message:"Something went wrong. Please try again."); }
    finally { setBusy(false); }
  }
  return <section className="contact section-pad" id="contact">
    <div className="contact-copy"><p className="eyebrow">A PERSONAL INTRODUCTION</p><h2>Make room for<br/><em>what matters.</em></h2><p>Tell us a little about what you are looking for. Our residences team will be in touch to arrange your private viewing.</p>
      <div className="contact-detail"><span>SALES GALLERY</span><b>By appointment · Monday–Saturday</b></div>
      <div className="contact-detail"><span>EMAIL</span><b>hello@aurelia-residences.example</b></div>
    </div>
    <form className="booking-form" onSubmit={submit}>
      <p className="eyebrow">BOOK A PRIVATE VIEWING</p>
      <label>YOUR NAME<input name="name" placeholder="Full name" required minLength={2}/></label>
      <div className="form-row"><label>EMAIL ADDRESS<input name="email" type="email" placeholder="you@example.com" required/></label><label>PHONE NUMBER<input name="phone" type="tel" placeholder="+91 98765 43210" required minLength={7}/></label></div>
      <label>PREFERRED DATE<input name="date" type="date" required min={new Date().toISOString().slice(0,10)}/></label>
      <label>MESSAGE<textarea name="message" rows={3} placeholder="Tell us what you are looking for (optional)"/></label>
      <button className="submit-button" type="submit" disabled={busy}>{busy?"SENDING…":"REQUEST A VIEWING"} <ArrowUpRight size={16}/></button>
      <p className="form-status" role="status">{status}</p>
      <p className="privacy-note">By submitting, you agree to be contacted about your enquiry. Your details are handled securely.</p>
    </form>
  </section>;
}