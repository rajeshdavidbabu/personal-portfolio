import { redirect } from "react-router";

// The about page is part of the home page now; keep old links working.
export const loader = () => redirect("/", 301);
