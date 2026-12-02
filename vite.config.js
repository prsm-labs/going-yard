import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Footer build time, stamped at build (Vercel / CI) -- replaces the old .git/hooks/pre-push + tracked .env.
// Format kept: MM/DD/YYYY - hh:mm:ss AM ET
if (!process.env.VITE_BUILD_TIME) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true,
  }).formatToParts(new Date()).map(x => [x.type, x.value]))
  process.env.VITE_BUILD_TIME = `${p.month}/${p.day}/${p.year} - ${p.hour}:${p.minute}:${p.second} ${p.dayPeriod} ET`
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})
