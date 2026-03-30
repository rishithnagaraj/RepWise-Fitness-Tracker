"use client";
import React from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { toast } from "sonner";

import client from "@/app/api/client";

const Signup = () => {
  const handelSignup = async (e) => {
    e.preventDefault();

    const email = e.target[0]?.value;
    const password = e.target[1]?.value;

    console.log(email, password);

    if (!email || !password) {
      toast.enter("please enter your email and password");
      return;
    }
    console.log("SUPABASE URL:", process.env.NEXT_PUBLIC_SUPABASE_URL);
    console.log(
      "ANON KEY length:",
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.length,
    );

    const { data, error } = await client.auth.signUp({
      email,
      password,
    });
    if (data) {
      toast.success("Success. Please Log in now");
    }
    if (error) {
      toast.error("Error in signing up.Try again");
    }

    console.log(data);
    console.log(error);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Sign up</CardTitle>
        <CardDescription>Enter email password to sign up</CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handelSignup}>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label>Email</Label>
              <Input
                id="email"
                type="email"
                required
                placeholder="example@gmail.com"
              />
            </div>

            <div className="grid gap-2">
              <Label>Password</Label>
              <Input id="password" type="password" required />
            </div>

            <Button type="submit" className="w-full">
              Signup
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default Signup;
