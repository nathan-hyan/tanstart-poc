import Footer from "@/app/_components/footer";
import { CMS_NAME, HOME_OG_IMAGE_URL } from "@/lib/constants";
// import { Inter } from "next/font/google";
import cn from "classnames";
import { ThemeSwitcher } from "./_components/theme-switcher";

import appCss from "./globals.css?url";
import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
} from "@tanstack/react-router";

// const inter = Inter({ subsets: ["latin"] });

// export const metadata: Metadata = {
//   title: `Next.js Blog Example with ${CMS_NAME}`,
//   description: `A statically generated blog example using Next.js and ${CMS_NAME}.`,
//   openGraph: {
//     images: [HOME_OG_IMAGE_URL],
//   },
// };

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "TanStack Start Blog Example" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
    component: RootLayout,
  }),
});

export default function RootLayout() {
  return (
    <html lang="en">
      <head>
        {/* TODO: Figure out how to add the favicon */}
        <HeadContent />
      </head>
      <body
        // className={cn(inter.className, "dark:bg-slate-900 dark:text-slate-400")}
        className="dark:bg-slate-900 dark:text-slate-400"
      >
        <ThemeSwitcher />
        <Outlet />
        <Scripts />
        <Footer />
      </body>
    </html>
  );
}
