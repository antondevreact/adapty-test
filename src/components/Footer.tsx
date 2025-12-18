const columns = [
  {
    title: "Paywall management",
    links: [
      "Paywall A/B tests",
      "No-code Builder",
      "Localization",
      "Targeting",
    ],
  },
  {
    title: "Infrastructure",
    links: ["Receipts backend", "Refund Saver", "SDKs", "Web API"],
  },
  {
    title: "Roles & Stages",
    links: ["For developers", "For marketers", "For founders"],
  },
  {
    title: "SDK",
    links: ["iOS", "Android", "React Native", "Flutter", "Unity"],
  },
  {
    title: "Resources",
    links: ["Docs", "Blog", "Case studies", "Changelog"],
  },
  {
    title: "Analytics & Company",
    links: ["Subscription BI", "About", "Careers"],
  },
];

export function Footer() {
  return (
    <footer
      className="bg-black py-12 text-slate-200 md:py-16"
      aria-label="Footer"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 border-b border-white/10 pb-8 md:grid-cols-3 lg:grid-cols-6">
          {columns.map((column) => (
            <div key={column.title} className="space-y-3 text-sm">
              <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
                {column.title}
              </h3>
              <ul className="space-y-1 text-sm text-slate-300">
                {column.links.map((link) => (
                  <li key={link} className="cursor-pointer hover:text-white">
                    {link}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs text-slate-500 md:flex-row">
          <p>© 2025 Adapty Tech Inc.</p>
          <div className="flex flex-wrap gap-3">
            <button type="button" className="hover:text-slate-300">
              Privacy policy
            </button>
            <button type="button" className="hover:text-slate-300">
              Terms
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
