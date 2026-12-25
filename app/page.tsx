import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Clock3, Globe2, ShieldCheck, Ship, Plane, FileCheck2, Truck, Boxes } from "lucide-react";
import { serviceItems } from "@/components/site";

export default function Home() {
  return <>
    <section className="hero"><div className="container hero-grid">
      <div><div className="eyebrow">Sri Lanka · Global connections</div><h1>Moving trade.<br/><span style={{color:"#28d0df"}}>Moving forward.</span></h1>
        <p>Reliable customs clearance and freight forwarding support for businesses importing and exporting across the world.</p>
        <div className="flex flex-wrap gap-3 mt-7"><Link className="btn" href="/quote">Request a freight quote <ArrowUpRight size={16}/></Link><Link className="btn btn-outline" href="/services/sea-freight">Explore services</Link></div>
        <div className="flex flex-wrap gap-5 mt-8 text-sm" style={{color:"#c7dce5"}}><span className="flex items-center gap-2"><ShieldCheck size={17} color="#28d0df"/> Compliance-focused</span><span className="flex items-center gap-2"><Globe2 size={17} color="#28d0df"/> Global agent network</span></div>
      </div>
      <div className="hero-card"><div className="eyebrow">Shipment enquiry</div><h3 className="text-2xl font-bold mt-2 mb-2">Where is your cargo?</h3><p style={{fontSize:13,marginTop:0}}>Enter your Axon tracking reference to view the latest available milestone.</p>
        <form action="/track" className="mt-5"><label htmlFor="tracking">TRACKING NUMBER</label><input id="tracking" name="number" placeholder="e.g. AXG-2027-00001" required/><button className="btn w-full" type="submit">Track shipment <ArrowRight size={16}/></button></form>
        <div className="mt-5 pt-4 flex items-center gap-2 text-xs" style={{borderTop:"1px solid #ffffff22",color:"#c7dce5"}}><Clock3 size={15}/> Tracking updates are provided as shipment milestones are confirmed.</div>
      </div>
    </div></section>
    <div className="container"><div className="stats">
      {[["Customs","Clearance support"],["Sea freight","FCL & LCL coordination"],["Air freight","Air cargo solutions"],["Sri Lanka","Local operations focus"]].map(([a,b])=><div className="stat" key={a}><strong>{a}</strong><span>{b}</span></div>)}
    </div></div>
    <section id="services" className="section"><div className="container"><div className="section-head"><div className="eyebrow">What we do</div><h2>Logistics solutions built around your business.</h2><p>From customs documentation to international freight coordination, Axon helps make every stage of your shipment easier to manage.</p></div>
      <div className="grid-3">{serviceItems.map((s)=><Link href={s.href} className="service-card" key={s.title}><div className="service-icon"><s.icon size={22}/></div><h3>{s.title}</h3><p>{s.desc}</p><div className="mt-5 text-sm font-bold" style={{color:"#079bb2"}}>Explore service <ArrowRight className="inline" size={15}/></div></Link>)}</div>
    </div></section>
    <section className="section section-soft"><div className="container grid-2 items-center"><div><div className="eyebrow">Why Axon Global</div><h2 className="text-4xl font-bold mt-3" style={{color:"var(--navy)"}}>A smarter way to manage every shipment.</h2><p className="muted leading-7">We focus on responsive communication, careful documentation and dependable coordination with service partners.</p>
      {["Clear quotation and scope of service","Shipment milestone updates","Document coordination and visibility","Local support with international connections"].map(x=><div className="flex gap-3 items-center my-4 text-sm font-semibold" key={x}><CheckCircle2 size={18} color="#12b3c9"/>{x}</div>)}
    </div><div className="panel" style={{background:"linear-gradient(145deg,#0a2b43,#13546b)",color:"white",padding:32}}><div className="eyebrow">Our approach</div><h3 className="text-3xl font-bold mt-3">One partner.<br/>Every shipment.</h3><p style={{color:"#c5dce5",lineHeight:1.8}}>We coordinate the moving parts of international trade so you can focus on running your business.</p><div className="grid grid-cols-2 gap-3 mt-7">{[[Ship,"Sea freight"],[Plane,"Air freight"],[FileCheck2,"Customs"],[Truck,"Delivery"]].map(([Icon,label]:any)=><div className="rounded-xl p-4" style={{background:"#ffffff13"}} key={label}><Icon size={22} color="#32d4e2"/><div className="text-sm font-bold mt-3">{label}</div></div>)}</div></div></div></section>
    <section className="section"><div className="container"><div className="cta"><div><h2>Have cargo to move?</h2><p>Tell us about your shipment. Our team will review your requirements.</p></div><Link className="btn" href="/quote">Request a quote <ArrowUpRight size={16}/></Link></div></div></section>
  </>;
}