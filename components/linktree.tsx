"use client";

import Image from "next/image";
import { ChalkFrame } from "@/components/chalk-frame";
import { QrBlock } from "@/components/qr-block";
import { site, whatsappLink } from "@/lib/site";
import {
  BagIcon,
  BeltIcon,
  CartIcon,
  ChatIcon,
  ChevronIcon,
  CrownIcon,
  DiamondIcon,
  FacebookIcon,
  InstagramIcon,
  TieIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "./icons";

const links = [
  {
    href: site.collections.shop,
    title: "تسوق الآن",
    hint: "تصفح مجموعتنا الكاملة",
    icon: BagIcon,
    featured: true,
  },
  {
    href: site.collections.standard,
    title: "Standard",
    hint: "ربطات عنق كلاسيكية",
    icon: TieIcon,
  },
  {
    href: site.collections.belt,
    title: "حزام بدون ثقوب",
    hint: "راحة وأناقة في آن واحد",
    icon: BeltIcon,
  },
  {
    href: site.instagram,
    title: "آراء عملائنا",
    hint: "تجاربهم .. ثقتنا",
    icon: ChatIcon,
  },
  {
    href: site.collections.premium,
    title: "Premium",
    hint: "جودة فاخرة",
    icon: CrownIcon,
  },
  {
    href: site.collections.luxury,
    title: "Luxury Silk",
    hint: "لمسة حرير .. فخامة تدوم",
    icon: DiamondIcon,
  },
] as const;

const socials = [
  { href: site.instagram, label: "إنستغرام", icon: InstagramIcon },
  { href: site.tiktok, label: "تيك توك", icon: TikTokIcon },
  { href: site.facebook, label: "فيسبوك", icon: FacebookIcon },
  { href: whatsappLink(), label: "واتساب", icon: WhatsAppIcon },
] as const;

export function Linktree() {
  return (
    <main className="relative z-10 mx-auto flex w-full max-w-md flex-1 flex-col items-center px-4 pb-10 pt-8 sm:max-w-[430px]">
      <div className="rise flex flex-col items-center text-center" style={{ "--d": "0ms" } as React.CSSProperties}>
        <div className="logo-ring">
          <Image
            src="/logo.png"
            alt={site.nameEn}
            width={148}
            height={148}
            priority
            className="h-[118px] w-[118px] rounded-full object-cover sm:h-[128px] sm:w-[128px]"
          />
        </div>
        <h1 className="gold-text mt-4 font-[family-name:var(--font-display)] text-[34px] font-semibold leading-none sm:text-[38px]">
          {site.nameEn}
        </h1>
        <div className="gold-rule mt-4" aria-hidden>
          <span />
          <i />
          <span />
        </div>
        <p className="mt-3 text-[15px] font-bold text-[#e8d7a3]">{site.taglineAr}</p>
        <p className="mt-1 text-[11px] font-semibold tracking-[0.18em] text-[#c9b27a]">
          {site.taglineEn}
        </p>
      </div>

      <nav className="mt-7 flex w-full flex-col gap-3">
        {links.map((link, index) => {
          const Icon = link.icon;
          return (
            <a
              key={link.title}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="link-card rise"
              dir="ltr"
              style={{ "--d": `${120 + index * 90}ms` } as React.CSSProperties}
            >
              <ChalkFrame variant={index} />
              <span className="link-icon">
                <Icon className="h-5 w-5" />
              </span>
              <span className="min-w-0 flex-1 text-center">
                <span className="block text-[17px] font-black leading-none text-[#f3e3b4]">
                  {link.title}
                </span>
                <span className="mt-1.5 block text-[12px] font-semibold text-[#cbb98a]">
                  {link.hint}
                </span>
              </span>
              {"featured" in link && link.featured ? (
                <span className="link-cart" aria-hidden>
                  <CartIcon className="h-4 w-4" />
                </span>
              ) : (
                <ChevronIcon className="h-5 w-5 shrink-0 text-[#d4af37] opacity-80" />
              )}
            </a>
          );
        })}
      </nav>

      <div
        className="rise mt-6 flex items-center justify-center gap-3.5"
        style={{ "--d": "680ms" } as React.CSSProperties}
      >
        {socials.map((social) => {
          const Icon = social.icon;
          return (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="social-orb"
              aria-label={social.label}
            >
              <Icon className="h-[18px] w-[18px]" />
            </a>
          );
        })}
      </div>

      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="wa-card rise mt-6"
        dir="ltr"
        style={{ "--d": "780ms" } as React.CSSProperties}
      >
        <ChalkFrame variant={6} />
        <span className="link-icon social-orb-solid">
          <WhatsAppIcon className="h-6 w-6" />
        </span>
        <span className="min-w-0 flex-1 text-center">
          <span className="block text-[16px] font-black leading-none text-[#f3e3b4]">
            تواصل معنا على واتساب
          </span>
          <span className="mt-1.5 block text-[12px] font-semibold text-[#cbb98a]">
            نرد عليك في أسرع وقت
          </span>
        </span>
        <span className="wa-cta">تواصل الآن</span>
      </a>

      <QrBlock />

      <p
        className="rise mt-6 text-sm font-semibold text-[#d4af37]"
        style={{ "--d": "940ms" } as React.CSSProperties}
      >
        شكراً لدعمكم المحلي
      </p>
    </main>
  );
}
