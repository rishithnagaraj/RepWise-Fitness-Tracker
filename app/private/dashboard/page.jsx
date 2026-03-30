"use client";

import { Button } from "@/components/ui/button";
import client from "@/app/api/client";

export default function Dashboard() {
  const handleSignOut = async () => {
    await client.auth.signOut();
  };

  return (
    <div>
      <h1>This is our dashboard</h1>

      <Button onClick={handleSignOut}>Sign out</Button>
    </div>
  );
}
