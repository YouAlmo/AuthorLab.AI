import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t bg-slate-950 text-slate-300">
      <div className="container grid gap-8 py-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="text-lg font-bold text-white">AuthorLab</div>
          <p className="mt-3 max-w-sm text-sm leading-6">
            Ethical AI text refinement for clarity, readability, tone, and responsible originality support.
          </p>
        </div>
        <FooterColumn title="Product" links={[["Humanizer", "/tool"], ["Quality Checker", "/detector"], ["Pricing", "/pricing"], ["Dashboard", "/dashboard"]]} />
        <FooterColumn title="Resources" links={[["Blog", "/blog"], ["FAQ", "/faq"], ["Usage History", "/history"]]} />
        <FooterColumn title="Policies" links={[["Terms", "/terms"], ["Privacy", "/privacy"], ["Academic Integrity", "/academic-integrity"], ["Billing", "/account"]]} />
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <div className="font-semibold text-white">{title}</div>
      <div className="mt-3 grid gap-2">
        {links.map(([label, href]) => (
          <Link key={href} href={href} className="text-sm hover:text-white">
            {label}
          </Link>
        ))}
      </div>
    </div>
  );
}
