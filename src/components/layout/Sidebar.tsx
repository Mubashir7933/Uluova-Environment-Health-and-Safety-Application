"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AlertTriangle,
  BarChart3,
  ClipboardCheck,
  Cog,
  FileWarning,
  GraduationCap,
  LayoutDashboard,
  Leaf,
  ListChecks,
  MapPin,
  ShieldCheck,
  Truck,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";

interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  /** Roadmap chunk that delivers this module (see docs/ROADMAP.md). */
  chunk: number;
}

/** Modules from chunks up to this one are live; later ones show as "Yakında". */
const CURRENT_CHUNK = 2;

const groups: { title: string; items: NavItem[] }[] = [
  {
    title: "Genel",
    items: [{ href: "/", label: "Yönetim Paneli", icon: LayoutDashboard, chunk: 1 }],
  },
  {
    title: "Bildirim & Faaliyet",
    items: [
      { href: "/bildirimler", label: "Saha Gözlemleri", icon: AlertTriangle, chunk: 4 },
      { href: "/olaylar", label: "Olaylar & Ramak Kala", icon: FileWarning, chunk: 8 },
      { href: "/dof", label: "Düzeltici Faaliyetler", icon: ListChecks, chunk: 5 },
      { href: "/denetimler", label: "Saha Denetimleri", icon: ClipboardCheck, chunk: 8 },
    ],
  },
  {
    title: "Yönetim",
    items: [
      { href: "/risk", label: "Risk Değerlendirmesi", icon: ShieldCheck, chunk: 8 },
      { href: "/cevre", label: "Çevre Yönetimi", icon: Leaf, chunk: 8 },
      { href: "/makine", label: "Makine Güvenliği", icon: Truck, chunk: 9 },
      { href: "/calisma-izni", label: "Çalışma İzinleri", icon: Wrench, chunk: 9 },
      { href: "/egitim", label: "Eğitim", icon: GraduationCap, chunk: 9 },
      { href: "/raporlar", label: "Raporlar", icon: BarChart3, chunk: 9 },
    ],
  },
  {
    title: "Sistem",
    items: [
      { href: "/lokasyonlar", label: "Lokasyonlar", icon: MapPin, chunk: 2 },
      { href: "/personel", label: "Personel", icon: Users, chunk: 2 },
      { href: "/ayarlar", label: "Ayarlar", icon: Cog, chunk: 3 },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-line bg-sidebar lg:flex">
      <Link href="/" className="block px-5 pb-4 pt-6" aria-label="ULUOVA EHS — Yönetim Paneli">
        <Image
          src="/brand/uluova-logo-white.png"
          alt="ULUOVA"
          width={500}
          height={140}
          preload
          className="h-auto w-40"
        />
        <p className="mt-2 pl-0.5 text-[10px] uppercase tracking-[0.18em] text-faint">EHS · Yönetim Sistemi</p>
      </Link>

      <nav className="flex-1 space-y-5 overflow-y-auto px-3 pb-6">
        {groups.map((g) => (
          <div key={g.title}>
            <p className="px-2 pb-1.5 text-[10px] uppercase tracking-wider text-faint">{g.title}</p>
            <ul className="space-y-0.5">
              {g.items.map(({ href, label, icon: Icon, chunk }) => {
                const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
                const ready = chunk <= CURRENT_CHUNK;
                return (
                  <li key={href}>
                    <Link
                      href={ready ? href : "#"}
                      aria-current={active ? "page" : undefined}
                      aria-disabled={!ready}
                      title={ready ? undefined : `Yakında — Aşama ${chunk}`}
                      className={`flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm transition-colors ${
                        active
                          ? "bg-blue-600/20 text-blue-200"
                          : ready
                            ? "text-slate-300 hover:bg-white/5"
                            : "cursor-not-allowed text-slate-500"
                      }`}
                    >
                      <Icon className="size-4 shrink-0" aria-hidden />
                      <span className="truncate">{label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}
