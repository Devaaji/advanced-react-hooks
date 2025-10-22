import { use } from "react";

async function fetchUser() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users/1", {
    cache: "no-store", // always fetch fresh data (you can use "force-cache" to cache it)
  });
  if (!res.ok) throw new Error("Failed to fetch user");
  return res.json();
}

export default function Page() {
  const user = use(fetchUser()); // ✅ using use() in a SERVER component

  // You can check this log in the server terminal
  console.log("USER", user);

  return (
    <div style={{ padding: 20 }}>
      <h1>User Info (Server)</h1>
      <p>
        <b>Name:</b> {user.name}
      </p>
      <p>
        <b>Email:</b> {user.email}
      </p>
    </div>
  );
}
