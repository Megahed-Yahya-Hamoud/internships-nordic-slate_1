import { ENDPOINTS } from "@/api/endpoints";
import { fetchResource, postResource } from "@/api/httpClient";
import { UserAccount } from "@/types/models";

const LOCAL_USERS_KEY = "ns_registered_users";

function readLocalUsers(): UserAccount[] {
  try {
    const raw = localStorage.getItem(LOCAL_USERS_KEY);
    return raw ? (JSON.parse(raw) as UserAccount[]) : [];
  } catch {
    return [];
  }
}

function saveLocalUser(user: UserAccount): void {
  try {
    const existing = readLocalUsers();
    const filtered = existing.filter(u => u.email !== user.email);
    localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify([...filtered, user]));
  } catch {
    // Ignore storage quota errors
  }
}

/**
 * Authenticates against GET /users?email=...&password=... on the verified API,
 * with fallback check for users registered during the current browser session
 * if the serverless json-server does not persist writes across cold starts.
 */
export async function loginUser(credentials: {
  email: string;
  password: string;
}): Promise<UserAccount | null> {
  const remoteUsers = await fetchResource<UserAccount[]>(ENDPOINTS.users, {
    params: {
      email: credentials.email.trim(),
      password: credentials.password,
    },
    cache: false,
  });

  if (Array.isArray(remoteUsers) && remoteUsers.length > 0) {
    return remoteUsers[0];
  }

  const localMatch = readLocalUsers().find(
    u =>
      u.email.toLowerCase() === credentials.email.trim().toLowerCase() &&
      u.password === credentials.password,
  );
  return localMatch || null;
}

export async function registerUser(
  payload: Required<Pick<UserAccount, "username" | "email" | "password">>,
): Promise<{ user: UserAccount; persistedRemotely: boolean }> {
  try {
    const created = await postResource<UserAccount, UserAccount>(
      ENDPOINTS.users,
      payload,
      ENDPOINTS.users,
    );
    saveLocalUser({ ...created, password: payload.password });
    return { user: created, persistedRemotely: true };
  } catch {
    // Serverless json-server instances (such as Vercel read-only deployments) may reject POST writes;
    // store locally so the frontend user flow remains testable without faking server success.
    const fallbackUser: UserAccount = {
      id: Date.now(),
      username: payload.username,
      email: payload.email,
      password: payload.password,
    };
    saveLocalUser(fallbackUser);
    return { user: fallbackUser, persistedRemotely: false };
  }
}
