import type { LucideIcon } from "lucide-react";
import {
  // BarChart3,
  ClipboardList,
  PlusCircle,
  Settings,
  Users,
} from "lucide-react";

import { routes } from "@/routes/route-paths";

type NavigationItem = {
  title: string;
  href: string;
  icon: LucideIcon;
  end?: boolean;
  isActive?: (pathname: string) => boolean;
  matchPaths?: ReadonlyArray<{
    path: string;
    end?: boolean;
  }>;
};

type NavigationSection = {
  title: string;
  items: readonly NavigationItem[];
};

export const navigation = [
  {
    title: "Principal",
    items: [
      {
        title: "Contactos",
        href: routes.contacts.root,
        icon: Users,
        end: true,
      },
      {
        title: "Registros",
        href: routes.records.root,
        icon: ClipboardList,
        end: true,
        isActive: (pathname) =>
          pathname === routes.records.root ||
          (pathname.startsWith(`${routes.records.root}/`) &&
            pathname !== routes.records.create),
      },
      {
        title: "Nuevo Registro",
        href: routes.records.create,
        icon: PlusCircle,
        end: true,
      },
      // {
      //   title: 'Estados',
      //   href: routes.statuses.root,
      //   icon: BarChart3,
      //   end: true,
      // },
    ],
  },
  {
    title: "Sistema",
    items: [
      {
        title: "Administración",
        href: routes.administration.root,
        icon: Settings,
        end: true,
      },
    ],
  },
] satisfies readonly NavigationSection[];

export const navigationItems: NavigationItem[] = navigation.flatMap(
  (section) => [...section.items],
);

export type { NavigationItem, NavigationSection };
