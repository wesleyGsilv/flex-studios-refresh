import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

import appCss from "../styles.css?url";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SiteLoader } from "@/components/SiteLoader";


const GTM_ID = "GTM-K9RS327L";
const SITE_URL = "https://flexstudios.com.br";

const LOCAL_BUSINESS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": ["RecordingStudio", "LocalBusiness"],
  "@id": `${SITE_URL}/#empresa`,
  name: "Flex Studios",
  url: SITE_URL,
  logo: `${SITE_URL}/favicon.png`,
  image: `${SITE_URL}/favicon.png`,
  description:
    "Estúdio de gravação, sala de ensaio, estúdio de podcast e videocast, locução, produção de vídeo e espaço para eventos em Belo Horizonte.",
  telephone: "+55-31-99009-0132",
  email: "flexstudios.site@gmail.com",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rua Monte Simplon, 1363",
    addressLocality: "Belo Horizonte",
    addressRegion: "MG",
    postalCode: "30550-160",
    addressCountry: "BR",
  },
  areaServed: { "@type": "City", name: "Belo Horizonte" },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "22:00",
    },
  ],
};

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Página não encontrada</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          A página que você procura não existe ou mudou de endereço.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Voltar ao início
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Esta página não carregou
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Algo deu errado do nosso lado. Tente recarregar ou volte ao início.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Tentar de novo
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Voltar ao início
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Flex Studios — Estúdio de gravação, ensaio e podcast em BH" },
      {
        name: "description",
        content:
          "Estúdio de gravação, sala de ensaio, estúdio de podcast e produção de vídeo em Belo Horizonte (Salgado Filho). Mais de 20 anos de experiência.",
      },
      { name: "author", content: "Flex Studios" },
      { property: "og:site_name", content: "Flex Studios" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:title", content: "Flex Studios — Estúdio de gravação, ensaio e podcast em BH" },
      {
        property: "og:description",
        content: "Estúdio de gravação, ensaio, podcast e produção audiovisual em Belo Horizonte.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "apple-touch-icon", href: "/favicon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
    scripts: [
      {
        children: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`,
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(LOCAL_BUSINESS_SCHEMA),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
      </head>
      <body>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const isNavigating = useRouterState({
    select: (state) => {
      const resolvedPathname = state.resolvedLocation?.pathname ?? state.location.pathname;
      const isRouteChange = state.location.pathname !== resolvedPathname;

      if (!isRouteChange) {
        return false;
      }

      return state.isLoading || state.isTransitioning || state.status === "pending";
    },
  });
  const [isBooting, setIsBooting] = useState(true);
  const [showRouteLoader, setShowRouteLoader] = useState(false);
  const routeLoaderStartedAt = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    let timeout = 0;

    const finishBoot = () => {
      timeout = window.setTimeout(() => setIsBooting(false), 500);
    };

    if (document.readyState === "complete") {
      finishBoot();
    } else {
      window.addEventListener("load", finishBoot, { once: true });
    }

    return () => {
      window.removeEventListener("load", finishBoot);
      if (timeout) {
        window.clearTimeout(timeout);
      }
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    let timeout = 0;

    if (isNavigating) {
      if (routeLoaderStartedAt.current == null) {
        routeLoaderStartedAt.current = Date.now();
      }

      setShowRouteLoader(true);
      return;
    }

    if (routeLoaderStartedAt.current == null) {
      setShowRouteLoader(false);
      return;
    }

    const elapsed = Date.now() - routeLoaderStartedAt.current;
    const remaining = Math.max(1000 - elapsed, 0);

    timeout = window.setTimeout(() => {
      setShowRouteLoader(false);
      routeLoaderStartedAt.current = null;
    }, remaining);

    return () => {
      if (timeout) {
        window.clearTimeout(timeout);
      }
    };
  }, [isNavigating]);

  return (
    <QueryClientProvider client={queryClient}>
      <SiteLoader active={isBooting || showRouteLoader} />
      <Outlet />
      <WhatsAppButton />
    </QueryClientProvider>
  );
}
