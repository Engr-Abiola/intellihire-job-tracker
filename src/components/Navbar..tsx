"use client";

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav style={{ padding: "1rem", background: "#111", color: "#fff" }}>
      <Link href="/" style={{ marginRight: "1rem", color: "#fff" }}>
        IntelliHire
      </Link>

      {session ? (
        <>
          <Link href="/dashboard" style={{ marginRight: "1rem", color: "#fff" }}>
            Dashboard
          </Link>
          <button onClick={() => signOut()}>Logout</button>
        </>
      ) : (
        <>
          <Link href="/login" style={{ marginRight: "1rem", color: "#fff" }}>
            Login
          </Link>
          <Link href="/register" style={{ color: "#fff" }}>
            Register
          </Link>
        </>
      )}
    </nav>
  );
}