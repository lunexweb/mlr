// Demo-only client-side "auth". Not secure — for showcase purposes.
const KEY = "mlr_demo_session";

export const DEMO_CREDENTIALS = {
  email: "demo@mlrwireless.co.za",
  password: "Demo1234!",
};

export type DemoSession = {
  email: string;
  name: string;
  loggedInAt: number;
};

export function getDemoSession(): DemoSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as DemoSession) : null;
  } catch {
    return null;
  }
}

export function signInDemo(email: string, password: string): DemoSession {
  if (email !== DEMO_CREDENTIALS.email || password !== DEMO_CREDENTIALS.password) {
    throw new Error("Invalid credentials. Use the prefilled demo login.");
  }
  const session: DemoSession = {
    email,
    name: "Thandi Nkosi",
    loggedInAt: Date.now(),
  };
  localStorage.setItem(KEY, JSON.stringify(session));
  return session;
}

export function signOutDemo() {
  if (typeof window !== "undefined") localStorage.removeItem(KEY);
}
