import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("routes/home.tsx"),
    route("contract", "routes/contract.tsx"),
] satisfies RouteConfig;
