type Kind = "email" | "github" | "linkedin" | "instagram" | "steam" | "discord";

export function SocialIcon({ kind, className = "h-[18px] w-[18px] shrink-0" }: { kind: Kind; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {kind === "email" && (<><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></>)}
      {kind === "github" && <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.870a3.37 3.37 0 0 0-.94-2.61c3.140-.35 6.440-1.540 6.440-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />}
      {kind === "linkedin" && (<><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></>)}
      {kind === "instagram" && (<><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></>)}
      {kind === "steam" && (<><circle cx="9" cy="15" r="5.5" /><path d="M13 11.5 18.5 6" /><circle cx="19.5" cy="5" r="1.8" /></>)}
      {kind === "discord" && (<><path d="M7 5h10a5 5 0 0 1 5 5v3a5 5 0 0 1-5 5h-2l-1.2-1.5H10.2L9 18H7a5 5 0 0 1-5-5v-3a5 5 0 0 1 5-5z" /><circle cx="9.5" cy="11.5" r="0.6" fill="currentColor" /><circle cx="14.5" cy="11.5" r="0.6" fill="currentColor" /></>)}
    </svg>
  );
}
