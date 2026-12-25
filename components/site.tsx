import Link from "next/link";
import Image from "next/image";
import { Anchor, ArrowUpRight, Boxes, FileCheck2, Globe2, Headphones, Plane, Ship, Truck } from "lucide-react";

export function Navbar() {
  return <header className="site-header"><div className="container flex items-center justify-between">
    <Link href="/" className="brand" aria-label="Axon Global Freight and Logistics home"><Image src="/axon-global-logo.png" alt="Axon Global Freight & Logistics — The Smart Trade Solutions" width={190} height={190} priority className="brand-logo" /></Link>
    <nav className="navlinks"><Link href="/#services">Services</Link><Link href="/about">About</Link><Link href="/track">Track</Link><Link href="/quote">Get a quote</Link><Link className="btn btn-dark" href="/login">Client login <ArrowUpRight size={15}/></Link></nav>
  </div></header>;
}
export function Footer() {
  return <footer className="footer"><div className="container"><div className="footer-grid">
    <div><div className="footer-brand"><Image src="/axon-global-logo.png" alt="Axon Global Freight & Logistics" width={150} height={150} /></div><p style={{fontSize:13,lineHeight:1.8,maxWidth:270}}>The smart trade solutions. Connecting Sri Lankan businesses to global markets through dependable logistics.</p></div>
    <div><h4>Services</h4><Link href="/services/customs">Customs clearance</Link><Link href="/services/sea-freight">Sea freight</Link><Link href="/services/air-freight">Air freight</Link><Link href="/services/trade">Trade solutions</Link></div>
    <div><h4>Quick links</h4><Link href="/about">About Axon</Link><Link href="/track">Track shipment</Link><Link href="/quote">Request a quote</Link><Link href="/login">Customer portal</Link></div>
    <div><h4>Contact</h4><a href="mailto:infoaxonglobal.lk@gmail.com">infoaxonglobal.lk@gmail.com</a><a href="tel:+94770881048">+94 77 088 1048</a><a href="https://wa.me/94770881048" target="_blank" rel="noreferrer">WhatsApp: 077 088 1048 ↗</a><p style={{fontSize:13,lineHeight:1.7}}>No. 436/8, Hamsiya Waththa,<br/>Elabadagama, Pannala, Sri Lanka</p></div>
  </div><div className="footer-bottom"><span>© {new Date().getFullYear()} Axon Global Logistics. All rights reserved.</span><span>THE SMART TRADE SOLUTIONS</span></div></div></footer>;
}
export const serviceItems = [
  {icon:FileCheck2,title:"Customs clearance",desc:"Import and export documentation coordination, declaration support and clearance process management.",href:"/services/customs"},
  {icon:Ship,title:"Sea freight",desc:"FCL and LCL freight coordination through trusted international shipping partners.",href:"/services/sea-freight"},
  {icon:Plane,title:"Air freight",desc:"Air cargo coordination for time-sensitive commercial shipments and urgent consignments.",href:"/services/air-freight"},
  {icon:Globe2,title:"Trade solutions",desc:"Supplier coordination, import planning, shipping documents and landed-cost guidance.",href:"/services/trade"},
  {icon:Truck,title:"Transport coordination",desc:"Port collection, warehouse transfers and final delivery through transport partners.",href:"/services/transport"},
  {icon:Boxes,title:"Supply chain support",desc:"Warehouse coordination, cargo handling and distribution planning as your business grows.",href:"/services/supply-chain"}
];
export function WhatsAppFloat() { return <a className="whatsapp-float" href="https://wa.me/94770881048" target="_blank" rel="noreferrer" aria-label="Chat with Axon Global on WhatsApp">WhatsApp <span>↗</span></a>; }
