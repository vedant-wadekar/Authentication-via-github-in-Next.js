// "use client"
// import { SessionProvider } from "next-auth/react";

// import React from 'react'

// const SessionWrapper = ({ children }) => {
//   return (
//     <SessionProvider>{childeren}</SessionProvider>
//   )
// }

// export default SessionWrapper
"use client";

import { SessionProvider } from "next-auth/react";

export default function SessionWrapper({ children }) {
  return (
    <SessionProvider>
      {children}
    </SessionProvider>
  );
}