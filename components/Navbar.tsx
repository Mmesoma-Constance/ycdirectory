
import Link from "next/link";
import Image from "next/image";
import { auth, signOut, signIn } from "@/auth";

export default async function Navbar() {
    const session = await auth();
    return (
        <>
        <header className="bg-white px-5 py-3 shadow-sm">
          <nav className="flex justify-between items-center">
           
            <div className="flex items-center gap-5">
              <Link href="/" className="">
              <Image src="/logo.png" alt="Logo" width={144} height={50} />
              </Link>
             
             <div className="flex space-x-4 text-black">
            {session && session.user ? (
  <>
    <Link href="/starup/create">
      <span>Create Startup</span>
    </Link>

    <form action={async () => {
      "use server";
    await signOut({ redirectTo: "/" });
    }}>
      <button type="submit" className="bg-red-500 text-white px-4 py-2 rounded">
        Sign Out
      </button>
    </form>

    <Link href={`/user/${session.user.id}`}>
      <span>{session.user.name}</span>
    </Link>
  </>
) : (
  <form action={async () => {
    "use server";
    await signIn("github");
  }}>
    <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
      Sign In
    </button>
  </form>
)}
            
               {/* {session && session.user ? (
                 <>

                   <span>Welcome, {session.user.name}</span>
                   <Link href="/profile" className="hover:underline">Profile</Link>
                   <Link href="/logout" className="hover:underline">Logout</Link>
                 </>
               ) : (
                 <>
                   <Link href="/login" className="hover:underline">Login</Link>
                   <Link href="/register" className="hover:underline">Register</Link>
                 </>
               )} */}
             </div>
            </div>
          </nav>
        </header>
        </>
    );
}