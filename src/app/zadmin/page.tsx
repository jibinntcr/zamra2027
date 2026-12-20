import type { Metadata } from "next";
import { Suspense } from "react";
import { AdminStudioClient } from "@/components/admin/AdminStudioClient";
import { ZamraBrandLoader } from "@/components/ZamraBrandLoader";
import {
  getExpectedAdminLoginId,
  isServerAdminAuthenticated
} from "@/lib/admin-auth";
import { getBackendStorageInfo } from "@/lib/backend-store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Zamra Executive Portal",
  robots: { index: false, follow: false }
};

export default async function ZAdminPage() {
  const [authenticated, storage] = await Promise.all([
    isServerAdminAuthenticated(),
    getBackendStorageInfo()
  ]);

  return (
    <Suspense
      fallback={<ZamraBrandLoader statusText="Opening Zamra Executive Portal" />}
    >
      <AdminStudioClient
        initialAuthenticated={authenticated}
        initialStorageLabel={storage.label}
        adminId={authenticated ? getExpectedAdminLoginId() : "zamra.admin"}
      />
    </Suspense>
  );
}
