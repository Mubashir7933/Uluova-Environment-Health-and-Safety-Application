import Image from "next/image";
import { Bell, Plus } from "lucide-react";

interface TopbarProps {
  title: string;
  subtitle: string;
}

export function Topbar({ title, subtitle }: TopbarProps) {
  return (
    <header className="flex items-center justify-between gap-4 border-b border-line bg-header px-6 py-4">
      <div className="flex min-w-0 items-center gap-4">
        <Image
          src="/brand/uluova-logo-white.png"
          alt="ULUOVA"
          width={500}
          height={140}
          className="h-auto w-24 shrink-0 lg:hidden"
        />
        <div className="min-w-0">
          <h1 className="truncate text-lg font-semibold text-ink">{title}</h1>
          <p className="truncate text-xs text-muted">{subtitle}</p>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-3">
        <button
          type="button"
          className="hidden items-center gap-2 rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-blue-500 sm:flex"
        >
          <Plus className="size-4" aria-hidden />
          Yeni Bildirim
        </button>
        <button
          type="button"
          aria-label="Bildirimler (3 okunmamış)"
          className="relative grid size-9 place-items-center rounded-lg border border-line text-slate-300 hover:bg-white/5"
        >
          <Bell className="size-4" aria-hidden />
          <span className="absolute -right-1 -top-1 grid size-4 place-items-center rounded-full bg-red-500 text-[10px] font-semibold text-white">
            3
          </span>
        </button>
        <div className="hidden items-center gap-2.5 md:flex">
          <div className="grid size-9 place-items-center rounded-full bg-slate-700 text-xs font-semibold text-slate-200">ÇM</div>
          <div className="leading-tight">
            <p className="text-sm text-ink">Çevre Mühendisi</p>
            <p className="text-[11px] text-muted">EHS Birimi</p>
          </div>
        </div>
      </div>
    </header>
  );
}
