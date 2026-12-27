import { index, route, type RouteConfig } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("resources", "routes/resources.tsx"),
  route("about", "routes/about.tsx"),
  route("action/set-theme", "routes/set-theme.ts"),
] satisfies RouteConfig;
