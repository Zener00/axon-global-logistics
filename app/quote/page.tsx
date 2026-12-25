"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
export default function Quote(){const [busy,setBusy]=useState(false);const [msg,setMsg]=useState("");const [err,setErr]=useState(false);
async function submit(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();

  const form = e.currentTarget;

  setBusy(true);
  setMsg("");
  setErr(false);

  try {
    const f = new FormData(form);

    const payload = {
      name: f.get("name"),
      company: f.get("company"),
      email: f.get("email"),
      phone: f.get("phone"),
      service: f.get("service"),
      origin: f.get("origin"),
      destination: f.get("destination"),
      cargo_description: f.get("cargo"),
      weight_kg: f.get("weight")
        ? Number(f.get("weight"))
        : null,
      volume_cbm: f.get("volume")
        ? Number(f.get("volume"))
        : null,
      notes: f.get("notes"),
    };

    const sb = createClient();

    const { data: { user }, error: authError } =
      await sb.auth.getUser();

    if (authError) {
      throw authError;
    }

    const { error } = await sb
      .from("quote_requests")
      .insert({
        ...payload,
        customer_id: user?.id || null,
      });

    if (error) {
      throw error;
    }

    setMsg(
      "Thank you. Your quotation request has been received. Our team will contact you."
    );

    form.reset();

  } catch (error) {
    console.error("Quotation submission error:", error);

    setErr(true);
    setMsg(
      "We could not submit your enquiry. Please try again or contact us through WhatsApp."
    );

  } finally {
    setBusy(false);
  }
}
return <><section className="page-hero"><div className="container"><div className="eyebrow">Start a shipment</div><h1>Request a freight quote</h1><p>Provide your shipment details. We will review the requirements and respond.</p></div></section><form className="form-card" onSubmit={submit}><h2 className="text-2xl font-bold mb-2" style={{color:"var(--navy)"}}>Shipment details</h2><p className="muted text-sm mb-6">Fields marked * are required.</p>{msg&&<div className={`notice ${err?"error":""}`}>{msg}</div>}<div className="form-grid">
<div className="field"><label>Full name *</label><input name="name" required maxLength={100}/></div><div className="field"><label>Company</label><input name="company" maxLength={150}/></div>
<div className="field"><label>Email *</label><input name="email" type="email" required/></div><div className="field"><label>Phone / WhatsApp *</label><input name="phone" required/></div>
<div className="field"><label>Service *</label><select name="service" required defaultValue=""><option value="" disabled>Select service</option><option>Sea freight - FCL</option><option>Sea freight - LCL</option><option>Air freight</option><option>Customs clearance</option><option>Transport / delivery</option><option>Trade solutions</option></select></div><div className="field"><label>Origin *</label><input name="origin" required placeholder="City, country"/></div>
<div className="field"><label>Destination *</label><input name="destination" required placeholder="City, country"/></div><div className="field"><label>Weight (kg)</label><input name="weight" type="number" min="0" step="0.01"/></div>
<div className="field"><label>Volume (CBM)</label><input name="volume" type="number" min="0" step="0.01"/></div><div className="field"><label>Cargo description *</label><input name="cargo" required placeholder="General cargo, machinery, food items..."/></div>
<div className="field full"><label>Additional details</label><textarea name="notes" placeholder="Incoterms, ready date, container size, special handling..."/></div>
</div><button className="btn mt-6" disabled={busy}>{busy?"Submitting...":"Submit quotation request"}</button><p className="text-xs muted mt-4">Submitting this form permits Axon Global Logistics to contact you about this enquiry. Do not upload confidential documents through this public form.</p></form></>}
