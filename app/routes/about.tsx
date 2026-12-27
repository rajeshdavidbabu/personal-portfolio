import { redirect } from "@remix-run/node";

// The about page is part of the home page now; keep old links working.
export const loader = () => redirect("/", 301);
