/** Re-mounted on every navigation: gives each page a soft entrance. */
export default function SiteTemplate({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
