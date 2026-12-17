import type { Metadata } from "next";
import { Suspense } from "react";
import { AdminStudioClient } from "@/components/admin/AdminStudioClient";
import { ZamraBrandLoader } from "@/components/ZamraBrandLoader";
import { isServerAdminAuthenticated } from "@/lib/admin-auth";
import { getBackendStorageInfo } from "@/lib/backend-store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Editorial & Backend Studio",
  robots: { index: false, follow: false }
};

export default async function AdminPage() {
  const [authenticated, storage] = await Promise.all([
    isServerAdminAuthenticated(),
    getBackendStorageInfo()
  ]);

  return (
    <Suspense
      fallback={<ZamraBrandLoader statusText="Opening Zamra Website Manager" />}
    >
      <AdminStudioClient
        initialAuthenticated={authenticated}
        initialStorageLabel={storage.label}
      />
    </Suspense>
  );
}
