import { Link } from "react-router-dom";
import Faq from "../components/Faq.jsx";
import ContactForm from "../components/ContactForm.jsx";
import { site } from "../config.js";

const Page = ({ title, legal, children }) => (
  <div className="container-x max-w-3xl py-12">
    <h1 className="text-4xl">{title}</h1>
    {legal && <p className="mt-2 text-sm text-charcoal/60">Last updated: {site.updated}</p>}
    {legal && site.legalDraft && <p className="mt-4 rounded-card bg-sand/50 p-4 text-sm">Draft: this page is being finalised and may change before launch.</p>}
    <div className="mt-8 space-y-4 text-charcoal/85">{children}</div>
  </div>
);
const H = ({ children }) => <h2 className="pt-6 text-2xl">{children}</h2>;
const L = ({ items }) => <ul className="list-inside list-disc space-y-1 text-sm">{items.map((i) => <li key={i}>{i}</li>)}</ul>;
const Mail = ({ to }) => <a className="text-terracotta" href={`mailto:${to}`}>{to}</a>;

export const About = () => (
  <Page title="About VYORA">
    <p>{site.company} is an online marketplace that connects shoppers with independent brands, local entrepreneurs and emerging creators across India.</p>
    <p>Every small brand deserves a big stage. We give sellers their own storefront, tools to manage products and orders, and a place to share how their products are made. We give shoppers a way to discover things they won't find everywhere else.</p>
    <p><Link to="/creators" className="text-terracotta">Meet our creators</Link> or <Link to="/sell" className="text-terracotta">open your own store</Link>.</p>
  </Page>
);

export const Contact = () => (
  <Page title="Contact us">
    <p>Questions, feedback or something went wrong? Send us a message and we'll get back to you within {site.replyTime}.</p>
    <div className="grid gap-8 md:grid-cols-2">
      <ContactForm topics={["General", "Order help", "Payments and refunds", "Seller question", "Feedback", "Privacy request"]} />
      <div className="space-y-3 text-sm">
        <p><b>Customer support</b><br /><Mail to={site.email} /></p>
        <p><b>Seller support</b><br /><Mail to={site.sellerEmail} /></p>
        <p><b>Phone</b><br />{site.phone}<br />{site.hours}</p>
        <p><b>Registered address</b><br />{site.address}</p>
      </div>
    </div>
  </Page>
);

export const Support = () => (
  <Page title="Customer support">
    <p>Find quick answers below. For anything else, <Link to="/contact" className="text-terracotta">contact us</Link>.</p>
    <Faq items={[
      ["How do I track my order?", "Go to My Orders. Each order shows its progress from Placed to Delivered, and updates when the seller moves it along."],
      ["Something is wrong with my order.", "Open My Orders and use Report a problem on that order, or send us a message with your order number. We'll look into it and help sort it out with the seller."],
      ["How do payments work?", "Payments are processed securely by Razorpay. We don't see or store your card or UPI details."],
      ["When will I get my refund?", "Once a refund is approved, the time it takes to reach you depends on your bank or payment provider."],
      ["How long does delivery take?", "Each seller ships their own products, so timing varies. Check your order tracker for the latest status."],
      ["How do reviews work?", "You can review a product after you've bought it. Open the product page and add your rating and comments."],
      ["Can I cancel or return an item?", "Contact us with your order number as soon as possible and we'll help you with the seller. What's possible depends on the item and how far along the order is."],
    ]} />
    <p className="text-sm">Need more help? Email <Mail to={site.email}> </Mail> or call {site.phone} ({site.hours}).</p>
  </Page>
);

export const SellerSupport = () => (
  <Page title="Seller support">
    <p>Everything you need to run your store on {site.company}. Not a seller yet? <Link to="/sell" className="text-terracotta">Open your store</Link>.</p>
    <Faq items={[
      ["How do I get started?", "Create your seller account, then add your brand story and products from your dashboard. New stores are reviewed by our team and appear publicly once verified."],
      ["How do I add or edit products?", "Open Products in your dashboard. You can set prices, discounts, stock, categories, descriptions and photos."],
      ["How do I manage orders?", "Open Orders in your dashboard to see incoming orders and delivery details. Update the status as you pack and ship so buyers can follow along."],
      ["How do Creator Stories work?", "Share a photo or video showing how your products are made from the Stories tab. Stories appear on the homepage and the Our Creators page."],
      ["How do shoppers find my city?", "Local Gems uses the city at the end of your business address, so make sure it's written there."],
      ["What are the fees and payout timelines?", `Contact seller support at ${site.sellerEmail} for the current fees and how payouts work.`],
      ["My store isn't showing publicly.", "Stores become visible after verification. If it's been longer than expected, contact seller support with your brand name."],
    ]} />
    <H>Contact seller support</H>
    <ContactForm topics={["Seller question", "Store verification", "Orders", "Payouts and fees", "Other"]} defaultTopic="Seller question" />
  </Page>
);

export const Privacy = () => (
  <Page title="Privacy Policy" legal>
    <p>{site.company} ("we", "us") respects your privacy. This policy explains what personal information we collect, why, and the choices you have. It applies to our website and services.</p>
    <H>Information we collect</H>
    <L items={["Account details: name, email and password (stored in hashed form).", "Delivery details: addresses you add at checkout.", "Orders and payments: what you bought and the payment status. Card and UPI details are handled by Razorpay and are not stored by us.", "Content you provide: reviews, messages to support, and for sellers, store details, product listings, photos and videos.", "Activity: items you view, save or add to your cart, used for recommendations."]} />
    <H>How we use it</H>
    <L items={["To create your account, process orders and deliver purchases.", "To show recommendations and help you find products.", "To provide support and respond to your messages.", "To keep the marketplace safe, prevent fraud and resolve disputes.", "To meet legal obligations."]} />
    <H>Who we share it with</H>
    <L items={["Sellers receive the delivery details and order information needed to fulfil your order.", "Razorpay processes payments.", "Cloudinary hosts images and videos uploaded to the site.", "Our hosting and database providers store data on our behalf.", "If you use the shopping assistant, your message and relevant product details are sent to our AI provider to produce suggestions.", "Authorities, where required by law."]} />
    <p className="text-sm">We do not sell your personal information.</p>
    <H>Storage and security</H>
    <p>We use encryption in transit, hashed passwords and access controls. No system is completely secure, so please use a strong, unique password. We keep personal information only as long as needed for the purposes above or as required by law.</p>
    <H>Your choices and rights</H>
    <p>You can ask to access, correct or delete your personal information, or withdraw consent, subject to applicable Indian law, including the Digital Personal Data Protection Act, 2023. Email <Mail to={site.privacyEmail} /> and we'll respond within a reasonable time.</p>
    <H>Browser storage</H>
    <p>We keep a sign-in token in your browser's session storage so you stay logged in during your visit. It is cleared when you log out or close the tab.</p>
    <H>Children</H>
    <p>{site.company} is for people aged 18 and over. We do not knowingly collect information from children.</p>
    <H>Changes</H>
    <p>We may update this policy. The date at the top shows when it last changed.</p>
    <H>Contact and grievances</H>
    <p>{site.company}, {site.address}. Email <Mail to={site.privacyEmail} />.</p>
  </Page>
);

export const Terms = () => (
  <Page title="Terms and Conditions" legal>
    <p>By using {site.company} you agree to these terms. If you do not agree, please do not use the site.</p>
    <H>1. Who can use VYORA</H>
    <p>You must be 18 or older and able to enter a binding contract under Indian law. Keep your login details safe; you are responsible for activity on your account.</p>
    <H>2. Our role</H>
    <p>{site.company} is a marketplace that connects buyers and independent sellers. Sellers are responsible for their products, descriptions, pricing, packaging and delivery. A sale is between the buyer and the seller.</p>
    <H>3. For buyers</H>
    <L items={["Prices are shown in Indian Rupees (₹).", "Payments are processed by Razorpay. An order is confirmed once payment is verified.", "Delivery times are estimates and vary by seller.", "Cancellations, returns and refunds depend on the product, the order status and applicable law. Contact support and we'll help.", "Reviews must be honest and based on your own purchase."]} />
    <H>4. For sellers</H>
    <L items={["Sellers must give accurate information and keep stock, prices and descriptions up to date.", "Stores are reviewed and may be approved, hidden or removed at our discretion.", "You may sell only products you are legally allowed to sell. Counterfeit, stolen, unsafe or illegal items are prohibited.", "You must fulfil paid orders promptly and keep order statuses accurate.", "Fees and payouts are as communicated by seller support."]} />
    <H>5. Not allowed</H>
    <L items={["Fraud, fake reviews or manipulating ratings.", "Uploading unlawful, abusive or infringing content.", "Attempting to access other accounts, disrupt the site or bypass security.", "Using the site to harass other users."]} />
    <H>6. Content you upload</H>
    <p>You keep ownership of your content. You give {site.company} a non-exclusive licence to display it on the site and in promotion of the marketplace. You confirm you have the rights to what you upload.</p>
    <H>7. Disputes</H>
    <p>If something goes wrong with an order, use Report a problem or contact support. We may help mediate but are not obliged to resolve every dispute.</p>
    <H>8. Limits of liability</H>
    <p>To the extent permitted by law, {site.company} is not liable for indirect or consequential loss, or for the acts of sellers, and the site is provided as available. Nothing here limits rights you have under Indian consumer law.</p>
    <H>9. Changes and termination</H>
    <p>We may update these terms or suspend accounts that break them. Continued use after changes means you accept them.</p>
    <H>10. Governing law</H>
    <p>These terms are governed by the laws of India. Courts at the location of our registered office have jurisdiction, subject to any rights you have under law.</p>
    <H>Contact</H>
    <p>{site.company}, {site.address}. <Mail to={site.email} />.</p>
  </Page>
);
