"use client";

import Link from "next/link";
import { useLang } from "@/src/lib/i18n";

export default function NotFound() {
  const { t } = useLang();
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center px-4 pt-24 text-center">
      <p className="mb-4 font-medium text-primary-light">{t.notFound.code}</p>
      <h1 className="mb-5 text-4xl font-semibold text-white md:text-6xl">{t.notFound.title}</h1>
      <p className="mb-10 max-w-md text-muted">{t.notFound.text}</p>
      <Link href="/" className="rounded-xl bg-primary px-7 py-3.5 font-semibold text-white hover:bg-primary-light">
        {t.notFound.back}
      </Link>
    </div>
  );
}
