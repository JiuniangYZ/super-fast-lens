import { UserSchema, type User } from "@my-app/schemas";
import { z } from "zod";

async function getUsers(): Promise<User[]> {
  const res = await fetch("http://localhost:3001/api/users", {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch users");
  const data = await res.json();
  return z.array(UserSchema).parse(data);
}

export default async function UsersPage() {
  const users = await getUsers();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-zinc-50 dark:bg-black font-sans">
      <main className="w-full max-w-md p-8">
        <h1 className="text-2xl font-semibold mb-6 text-black dark:text-zinc-50">
          Users
        </h1>
        <ul className="space-y-4">
          {users.map((user) => (
            <li
              key={user.id}
              className="p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900"
            >
              <p className="font-medium text-black dark:text-zinc-50">
                {user.name}
              </p>
              <p className="text-sm text-zinc-500">{user.email}</p>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
