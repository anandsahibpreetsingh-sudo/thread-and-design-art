import Link from "next/link";
import { SHOP_URL, CONTACT, BUSINESS } from "./catalog";
import RugMark from "./RugMark";

const PINTEREST = "https://in.pinterest.com/Threadandesignart/";

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap ftr-grid">
        <div>
          <RugMark width={88} ink="#f3eee5" brass="#c9a876" bg="transparent" className="ftr-mark" />
          <p className="logo sm">
            THREAD <i>&amp;</i> DESIGN ART<sup className="tm">™</sup>
          </p>
          <p className="muted">
            Handmade Kashmiri chain-stitch rugs, cushion covers and pashmina, made by artisans and
            shipped to your door.
          </p>
        </div>
        <div>
          <h4>Shop</h4>
          <ul>
            <li><Link href="/collections/kashmiri-rugs">Handmade Kashmiri rugs</Link></li>
            <li><Link href="/collections/chain-stitch-rugs">Chain stitch rugs</Link></li>
            <li><Link href="/collections/namda-rugs">Kashmiri namda rugs</Link></li>
            <li><Link href="/collections/chain-stitch-cushion-covers">Chain stitch cushion covers</Link></li>
            <li><Link href="/collections/silk-wall-hangings">Wall hangings</Link></li>
            <li><Link href="/collections/pashmina-shawls">Pashmina shawls</Link></li>
            <li><Link href="/collections/velvet-suzani-jackets">Velvet Suzani jackets</Link></li>
            <li><Link href="/collections/block-print-quilts">Block print quilts</Link></li>
            <li><Link href="/collections/block-print-throws">Block print throws</Link></li>
            <li><Link href="/shop">Everything</Link></li>
            <li><Link href="/trade">Trade &amp; bulk orders</Link></li>
          </ul>
        </div>
        <div>
          <h4>Our craft</h4>
          <ul>
            <li><Link href="/craft/chain-stitch-rugs">How chain-stitch rugs are made</Link></li>
            <li><Link href="/craft/pashmina">Handcrafted pashmina shawls</Link></li>
            <li><Link href="/guides">Rug buying and care guides</Link></li>
            <li><Link href="/about">About us &amp; Anand Creations</Link></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li>
              <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp {CONTACT.phone}</a>
            </li>
            <li>
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </li>
            <li>
              <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer">Instagram @thread_and_design_art</a>
            </li>
            <li>
              <a href={PINTEREST} target="_blank" rel="noopener noreferrer">Pinterest ↗</a>
            </li>
            <li>
              <a href={SHOP_URL} target="_blank" rel="noopener noreferrer">Etsy shop ↗</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap fine">
        Thread and Design Art is a trading name of {BUSINESS.legalName} (proprietor: {BUSINESS.proprietor}), {BUSINESS.address}.
        <br />
        © {new Date().getFullYear()} Thread and Design Art™. All rights reserved. ·{" "}
        <Link href="/policies/shipping">Shipping</Link> · <Link href="/policies/returns">Returns &amp; refunds</Link> ·{" "}
        <Link href="/policies/terms">Terms</Link> · <Link href="/policies/privacy">Privacy</Link>
      </div>
    </footer>
  );
}
