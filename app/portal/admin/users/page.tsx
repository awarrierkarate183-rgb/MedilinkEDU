import { requireRole } from "@/lib/auth/session";
import { createAdminClient } from "@/lib/supabase/admin";
import { PortalEmpty } from "@/components/portal/PortalEmpty";
import { ConnectionTrouble } from "@/components/portal/ConnectionTrouble";

function displayName(user: { full_name?: string | null; email?: string | null }) {
  return user.full_name?.trim() || user.email || "Account";
}

export default async function AdminUsersPage() {
  const { user: actor } = await requireRole(["SUPER_ADMIN", "STATE_ADMIN"]);
  const admin = createAdminClient();
  if (!admin) return <ConnectionTrouble />;

  const { data: users, error } = await admin
    .from("profiles")
    .select("id, full_name, email, role, status, grade, chapter_id, chapters(school, chapter_code)")
    .order("created_at", { ascending: false });

  if (error) return <ConnectionTrouble />;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Users</h2>
        <p className="mt-1 text-sm text-muted">
          Every account in Auth that has a profile, including administrators.
          Passwords are never stored here. Your row is marked so you can see
          that this login is connected.
        </p>
      </div>
      {!users?.length ? (
        <PortalEmpty title="No users yet" body="Accounts appear after a chapter starts, an advisor adds a student, or an administrator is created in Supabase." />
      ) : (
        <ul className="divide-y divide-border rounded-[var(--radius)] bg-white">
          {users.map((user) => {
            const chapter = Array.isArray(user.chapters) ? user.chapters[0] : user.chapters;
            const isYou = user.id === actor.id;
            return (
              <li key={user.id} className="px-4 py-3">
                <p className="font-semibold">
                  {displayName(user)}
                  {isYou ? <span className="ml-2 text-sm font-semibold text-gold">You</span> : null}
                </p>
                <p className="text-sm text-muted">
                  {user.email || "No email on file"} · {user.role} · {user.status}
                  {chapter?.school ? ` · ${chapter.school}` : isYou ? " · Organization admin" : ""}
                  {user.grade ? ` · Grade ${user.grade}` : ""}
                </p>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
