import type { Metadata } from "next";
import { chatGPTSignOutPath, requireChatGPTUser } from "../chatgpt-auth";
import { getPublicSettings, isAdmin } from "../../db/site-settings";
import { AdminPanel } from "./AdminPanel";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Shopkeeper",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const user = await requireChatGPTUser("/admin");
  const authorized = await isAdmin(user.email);
  const settings = await getPublicSettings();

  return (
    <main className="admin-shell">
      <div className="admin-topbar">
        <a className="wordmark" href="/" aria-label="The Celtic Sunflower home">
          <img src="/logo-wordmark-teal.png" alt="" aria-hidden="true" />
        </a>
        <div className="admin-user">
          <span>{user.displayName}</span>
          <a href={chatGPTSignOutPath("/")}>Sign out</a>
        </div>
      </div>
      <div className="admin-wrap">
        <div className="admin-heading">
          <h1>Shopkeeper<br /><em>desk.</em></h1>
          <p>Keep the weekly hours current, or turn on a clear closure notice before weather, holidays, or a well-earned day away.</p>
        </div>
        {authorized ? (
          <AdminPanel initialSettings={settings} />
        ) : (
          <section className="admin-panel">
            <div className="admin-section" style={{ gridColumn: "1 / -1" }}>
              <h2>This account does not have shopkeeper access.</h2>
              <p>Sign in with an account on the shopkeeper access list to change the public site.</p>
              <a className="text-link" href="/">Return to the shop</a>
            </div>
          </section>
        )}
        <p className="admin-note">Changes are shared immediately with everyone who visits the public site.</p>
      </div>
    </main>
  );
}
