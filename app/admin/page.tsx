import type { Metadata } from "next";
import { getCloudflareAccessUser } from "../cloudflare-access";
import { getPublicSettings, isAdmin } from "../../db/site-settings";
import { AdminPanel } from "./AdminPanel";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Shopkeeper",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const user = await getCloudflareAccessUser();
  const authorized = user ? await isAdmin(user.email) : false;
  const settings = await getPublicSettings();

  return (
    <main className="admin-shell">
      <div className="admin-topbar">
        <a className="wordmark" href="/" aria-label="The Celtic Sunflower home">
          <img src="/logo-wordmark-teal.png" alt="" aria-hidden="true" />
        </a>
        <div className="admin-user">
          <span>{user?.displayName ?? "Shopkeeper"}</span>
          {user ? <a href="/cdn-cgi/access/logout">Sign out</a> : null}
        </div>
      </div>
      <div className="admin-wrap">
        <div className="admin-heading">
          <h1>Shopkeeper<br /><em>desk.</em></h1>
          <p>Keep the weekly hours current, or turn on a clear closure notice before weather, holidays, or a well-earned day away.</p>
        </div>
        {user && authorized ? (
          <AdminPanel initialSettings={settings} />
        ) : (
          <section className="admin-panel">
            <div className="admin-section" style={{ gridColumn: "1 / -1" }}>
              <h2>{user ? "This account does not have shopkeeper access." : "Shopkeeper sign-in is required."}</h2>
              <p>{user
                ? "Sign in with an account on the shopkeeper access list to change the public site."
                : "Cloudflare Access protects this page. Use one of the two approved shopkeeper email addresses."}</p>
              <a className="text-link" href="/">Return to the shop</a>
            </div>
          </section>
        )}
        <p className="admin-note">Changes are shared immediately with everyone who visits the public site.</p>
      </div>
    </main>
  );
}
