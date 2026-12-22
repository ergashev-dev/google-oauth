import { Suspense } from "react";
import Image from "next/image";
import { connection } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "./auth";
import { SignInButton, SignOutButton } from "./auth-buttons";

async function Profile() {
  await connection();
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    return <SignInButton />;
  }

  const { name, email, image } = session.user;

  return (
    <>
      {image && (
        <Image
          src={image}
          alt={name ?? "Avatar"}
          width={96}
          height={96}
          className="rounded-full"
        />
      )}
      <div className="text-center">
        <h1 className="text-2xl font-semibold">{name}</h1>
        <p className="opacity-60">{email}</p>
      </div>
      <SignOutButton />
    </>
  );
}

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6">
      <Suspense fallback={<p>Yuklanmoqda...</p>}>
        <Profile />
      </Suspense>
    </main>
  );
}
