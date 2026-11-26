const PATHS = {
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></>,
  facebook: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  tiktok: <path fill="currentColor" stroke="none" d="M19.6 6.7a4.8 4.8 0 0 1-3.8-4.2h-3.4v13.3a2.9 2.9 0 1 1-2-2.8V9.5a6.3 6.3 0 1 0 5.4 6.3V9.3a8.2 8.2 0 0 0 4.8 1.5V7.4a4.8 4.8 0 0 1-1-.7z" />,
  youtube: <><rect x="2" y="5" width="20" height="14" rx="4" /><path d="m10 9 5 3-5 3z" /></>,
  spotify: <><circle cx="12" cy="12" r="10" /><path d="M7 9.5c3.5-1 7-.7 10 1M7.5 13c3-.8 5.8-.5 8.2 1M8.2 16.2c2.2-.5 4.2-.3 6 .8" /></>,
  soundcloud: <path d="M3 14v3M6 11v6M9 9v8M12 7v10h6a3.5 3.5 0 0 0 .3-7A5.5 5.5 0 0 0 12 7z" />,
  paypal: <><rect x="2" y="6" width="20" height="14" rx="3" /><path d="M2 10h20M16 15h2" /></>,
  dolar: <path d="M12 2v20M17 6.5C16 5 14.200 4.500 12 4.500c-3 0-5 1.400-5 3.600 0 5 10 2.600 10 7.600 0 2.300-2 3.800-5 3.800-2.400 0-4.300-.8-5.200-2.400" />,
  transfer: <path d="M3 8h15m-4-4 4 4-4 4M21 16H6m4-4-4 4 4 4" />,
}

export default function Icon({ name, size = 20 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PATHS[name]}
    </svg>
  )
}
