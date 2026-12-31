import { ViewTransition } from "react";

// template монтується наново на кожній сторінці, тому стара плавно зникає,
// а нова виїжджає знизу. Шапка при цьому стоїть на місці (див. globals.css)
export default function Template({ children }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      {children}
    </ViewTransition>
  );
}
