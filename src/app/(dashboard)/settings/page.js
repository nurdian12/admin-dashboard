export default function SettingsPage() {
  return (
    <div className="max-w-2xl space-y-6">
      <div className="p-6 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
        <h3 className="font-semibold text-base mb-2">Informasi Sistem</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
          Aplikasi berjalan menggunakan Next.js App Router + Prisma ORM (SQLite local dev).
        </p>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-700">
            <span className="text-slate-500 dark:text-slate-400">Database Provider</span>
            <span className="font-medium">SQLite (prisma/dev.db)</span>
          </div>
          <div className="flex justify-between py-2 border-b border-slate-100 dark:border-slate-700">
            <span className="text-slate-500 dark:text-slate-400">Autentikasi</span>
            <span className="font-medium">JWT HTTP-Only Cookie (jose + bcryptjs)</span>
          </div>
          <div className="flex justify-between py-2">
            <span className="text-slate-500 dark:text-slate-400">UI Framework</span>
            <span className="font-medium">React + Tailwind CSS</span>
          </div>
        </div>
      </div>
    </div>
  );
}
