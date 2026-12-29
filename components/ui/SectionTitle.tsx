export function SectionTitle({ children, lead, className = "" }: { children: React.ReactNode; lead?: string; className?: string }) {
  return (
    <div className={className}>
      <h2 className="text-3xl">{children}</h2>
      {lead && <p className="mt-1.5 text-lg font-semibold">{lead}</p>}
    </div>
  );
}
