import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense, type ReactNode } from "react";
import { isAdmin, passwordIsSet } from "@/lib/admin-auth";
import { cloudinaryConfig, imageUrl } from "@/lib/cloudinary";
import { builtInCategories, fetchUploads, type Upload } from "@/lib/uploads";
import { applyEdit, readOverrides, remainingBuiltIns, type Overrides } from "@/lib/builtins";
import { CHAPTER_MAX, chapterPieces } from "@/lib/chapters";
import { deckSlots, pieceIndex } from "@/lib/deck";
import { servicePages } from "@/content/services";
import { site } from "@/content/site";
import { Dashboard, type AdminUpload } from "./Dashboard";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = {
  title: `Admin — ${site.name}`,
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <Centered>
          <p className="text-muted">Loading…</p>
        </Centered>
      }
    >
      <AdminGate />
    </Suspense>
  );
}

async function AdminGate() {
  await connection(); // settings and login are checked on every visit, never baked in at build time
  const cfg = cloudinaryConfig();
  const missing = [!passwordIsSet() && "ADMIN_PASSWORD", !cfg && "CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET"].filter(
    (m): m is string => Boolean(m),
  );
  if (!passwordIsSet()) return <SetupNote missing={missing} />;
  if (!(await isAdmin()))
    return (
      <Centered>
        <LoginForm />
      </Centered>
    );
  if (!cfg) return <SetupNote missing={missing} />;

  let fresh: Upload[];
  let overrides: Overrides;
  try {
    [fresh, overrides] = await Promise.all([fetchUploads(), readOverrides()]);
  } catch (err) {
    console.error(err);
    return (
      <Centered>
        <h2 className="font-serif text-3xl">Can&apos;t reach Cloudinary</h2>
        <p className="mt-3 text-muted">The connection to Cloudinary timed out. Your files are safe there — check the internet connection and reload this page.</p>
      </Centered>
    );
  }

  const uploads: AdminUpload[] = fresh.map((u) => {
    const m = u.item.media;
    return {
      id: u.id,
      source: "upload",
      type: u.type,
      service: u.service,
      title: u.item.title,
      category: u.item.category,
      brand: u.item.brand ?? "",
      createdAt: u.createdAt,
      bytes: u.bytes,
      ratio: u.item.ratio,
      frame: u.frame,
      width: u.width,
      height: u.height,
      thumb: m.type === "video" ? m.poster : imageUrl(cfg, u.id, 500),
      src: m.type === "video" || m.type === "photo" ? m.src : "",
      poster: m.type === "video" ? m.poster : undefined,
    };
  });

  // Built-in pieces from content/gallery.ts, with the admin's edits applied
  const hidden = new Set(overrides.hidden);
  const builtIns: AdminUpload[] = servicePages.flatMap((s) =>
    remainingBuiltIns(s.slug, overrides).map(({ id, item: original }) => {
      const edit = overrides.edits[id];
      const item = applyEdit(original, edit);
      const m = original.media;
      return {
        id,
        source: "builtin",
        hidden: hidden.has(id),
        item,
        type: m.type === "video" ? "video" : "image",
        service: s.slug,
        title: item.title,
        category: item.category,
        brand: item.brand ?? "",
        createdAt: "",
        bytes: 0,
        ratio: item.ratio,
        frame: edit?.frame ?? "auto",
        width: m.type === "image" ? m.src.width : 0,
        height: m.type === "image" ? m.src.height : 0,
        thumb: "",
        src: "",
      };
    }),
  );

  const services = servicePages.map((s) => ({
    slug: s.slug,
    label: s.label,
    categories: [...new Set([...builtInCategories(s.slug), ...[...uploads, ...builtIns].filter((u) => u.service === s.slug).map((u) => u.category)])],
  }));

  // Home page card deck: the saved choice (a deleted piece is replaced)
  const index = pieceIndex(fresh, overrides);
  const deck = deckSlots(index, overrides).map((s) => ({ ref: s.ref, kind: s.kind, title: s.title ?? "" }));

  const chapters = servicePages.map((s) => ({ slug: s.slug, refs: chapterPieces(s.slug, fresh, overrides).map((p) => p.ref), custom: Boolean(overrides.chapters?.[s.slug]) }));

  return <Dashboard services={services} uploads={uploads} builtIns={builtIns} deck={deck} deckCustom={Boolean(overrides.deck)} chapters={chapters} chapterMax={CHAPTER_MAX} siteName={site.name} />;
}

function Centered({ children }: { children: ReactNode }) {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        <div className="mb-6 flex items-baseline justify-between">
          <h1 className="font-serif text-5xl">Admin</h1>
          <Link href="/" className="link-draw text-sm text-muted">
            ← Website
          </Link>
        </div>
        <div className="glass-strong rounded-[28px] p-7">{children}</div>
      </div>
    </main>
  );
}

function SetupNote({ missing }: { missing: string[] }) {
  return (
    <Centered>
      <h2 className="font-serif text-3xl">Setup needed</h2>
      <p className="mt-3 text-muted">
        Add these settings to the server&apos;s environment variables (locally in <code>.env.local</code>, on Vercel under Project → Settings →
        Environment Variables), then restart or redeploy:
      </p>
      <ul className="mt-4 list-disc pl-6">
        {missing.map((m) => (
          <li key={m}>
            <code>{m}</code>
          </li>
        ))}
      </ul>
    </Centered>
  );
}
