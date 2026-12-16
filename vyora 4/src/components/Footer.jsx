import { Link } from "react-router-dom";
const cols = {
  "About VYORA": [["Our story", "/about"], ["Our Creators", "/creators"]],
  Support: [["Contact", "/contact"], ["Customer Support", "/support"], ["Seller Support", "/seller-support"]],
  Legal: [["Privacy Policy", "/privacy"], ["Terms and Conditions", "/terms"]],
};
export default function Footer() {
  return (
    <footer className="bg-charcoal text-ivory">
      <div className="container-x grid gap-10 py-14 md:grid-cols-4">
        <div><p className="font-display text-2xl tracking-[0.18em]">VYORA</p>
          <p className="mt-3 max-w-xs text-sm text-ivory/70">Every Small Brand Deserves a Big Stage.</p></div>
        {Object.entries(cols).map(([h, ls]) => (
          <div key={h}><h3 className="font-sans text-sm font-bold">{h}</h3>
            <ul className="mt-3 space-y-2 text-sm text-ivory/70">{ls.map(([l, to]) => <li key={to}><Link className="hover:text-terracotta" to={to}>{l}</Link></li>)}</ul></div>
        ))}
      </div>
      <div className="container-x flex flex-wrap justify-between gap-3 border-t border-ivory/15 py-5 text-sm text-ivory/60">
        <p>© {new Date().getFullYear()} VYORA</p>
        <p className="flex gap-4">{["Instagram", "Pinterest", "YouTube"].map((s) => <a key={s} href={`https://www.${s.toLowerCase()}.com`} target="_blank" rel="noreferrer" className="hover:text-terracotta">{s}</a>)}</p>
      </div>
    </footer>
  );
}
