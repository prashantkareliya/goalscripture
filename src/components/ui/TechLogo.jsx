import {
  siAndroid,
  siAngular,
  siApple,
  siBootstrap,
  siCloudflare,
  siCss,
  siDart,
  siDjango,
  siDocker,
  siExpo,
  siExpress,
  siFirebase,
  siFlutter,
  siGithubactions,
  siGooglecloud,
  siGooglemaps,
  siGoogleplay,
  siGraphql,
  siHtml5,
  siIonic,
  siJavascript,
  siJetpackcompose,
  siK6,
  siKotlin,
  siKubernetes,
  siLaravel,
  siMongodb,
  siMui,
  siMysql,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siNuxt,
  siOpenid,
  siOpenjdk,
  siOpentelemetry,
  siPhp,
  siPostgresql,
  siPython,
  siReact,
  siRedis,
  siRedux,
  siShopify,
  siSqlite,
  siSwift,
  siTailwindcss,
  siTerraform,
  siTypescript,
  siVitest,
  siVuedotjs,
  siWordpress,
} from "simple-icons";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

// Brand logos from Simple Icons (CC0). Where a technology has no logo of its
// own, the closest official one is used (e.g. React for React Native).
const BRAND = {
  HTML5: siHtml5,
  CSS3: siCss,
  JavaScript: siJavascript,
  TypeScript: siTypescript,
  React: siReact,
  "Next.js": siNextdotjs,
  Angular: siAngular,
  "Vue.js": siVuedotjs,
  Nuxt: siNuxt,
  Redux: siRedux,
  "Tailwind CSS": siTailwindcss,
  Bootstrap: siBootstrap,
  "Material UI": siMui,
  "Node.js": siNodedotjs,
  "Express.js": siExpress,
  NestJS: siNestjs,
  PHP: siPhp,
  Laravel: siLaravel,
  Python: siPython,
  Django: siDjango,
  GraphQL: siGraphql,
  PostgreSQL: siPostgresql,
  "PostgreSQL (pgvector)": siPostgresql,
  MySQL: siMysql,
  MongoDB: siMongodb,
  Firebase: siFirebase,
  "Firebase Cloud Messaging": siFirebase,
  Redis: siRedis,
  WordPress: siWordpress,
  Shopify: siShopify,
  Flutter: siFlutter,
  Dart: siDart,
  "React Native": siReact,
  Expo: siExpo,
  Ionic: siIonic,
  Kotlin: siKotlin,
  Java: siOpenjdk,
  "Jetpack Compose": siJetpackcompose,
  "Android SDK": siAndroid,
  Swift: siSwift,
  SwiftUI: siSwift,
  "Objective-C": siApple,
  "iOS SDK": siApple,
  SQLite: siSqlite,
  "Google Maps SDK": siGooglemaps,
  "In-app purchases": siGoogleplay,
  "Google Cloud": siGooglecloud,
  Docker: siDocker,
  Kubernetes: siKubernetes,
  Terraform: siTerraform,
  "GitHub Actions": siGithubactions,
  Vitest: siVitest,
  k6: siK6,
  OpenTelemetry: siOpentelemetry,
  "OpenID Connect": siOpenid,
  Cloudflare: siCloudflare,
};

// No brand logo available: use one of our line icons instead.
const FALLBACK = {
  "REST APIs": "plug",
  "Headless CMS": "layout",
  AWS: "cloud",
  "OAuth 2.0": "shield",
  "Design tokens": "layout",
  "WCAG 2.2": "check",
  Playwright: "check",
};

/** Logo for a technology name; falls back to a neutral icon. */
export function TechLogo({ name, className }) {
  const brand = BRAND[name];
  if (!brand) {
    return (
      <Icon name={FALLBACK[name] ?? "code"} className={cn("text-brand", className)} />
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill={`#${brand.hex}`}
      className={cn("h-5 w-5 shrink-0", className)}
    >
      <path d={brand.path} />
    </svg>
  );
}
