"use client"
import { useSession, signIn, signOut } from "next-auth/react"
import Image from "next/image";


export default function Component() {
  const { data: session } = useSession() //session key
  console.log(session)
  if (session) {
    return <>
      Signed in as {session.user.email} <br />
      <button onClick={() => signOut()}>Sign out</button>
      <Image
        src={session.user.image}
        alt={session.user.name}
        width={100}
        height={100}
      />
    </>
  }
  return <>
    Not signed in <br />
    <button onClick={() => signIn()}>Sign in using github</button>
    <button onClick={() => signIn()}>Sign in using google</button>
    <button onClick={() => signIn()}>Sign in using apple</button>
    <button onClick={() => signIn()}>Sign in using discord</button>
  </>
}