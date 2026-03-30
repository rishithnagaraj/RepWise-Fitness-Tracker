"use client";

import { createClient } from "@supabase/supabase-js";

console.log("SUPABASE_URL:", process.env.NEXT_PUBLIC_SUPABASE_URL);
console.log(
  "ANON_KEY length:",
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.length,
);

const client = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
);

export default client;
