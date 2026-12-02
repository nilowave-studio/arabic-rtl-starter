import Link from "next/link";

const links = [
  { href: "#features", label: "المزايا" },
  { href: "https://github.com/nilowave-studio/arabic-rtl-starter", label: "GitHub" },
];

export default function Navbar() {
  return (
    <header className="border-b border-gray-200">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-bold text-brand-900">
          قالب عربي <span className="text-brand-600">RTL</span>
        </Link>
        <ul className="flex items-center gap-6 text-sm font-medium text-gray-700">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="hover:text-brand-600">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
