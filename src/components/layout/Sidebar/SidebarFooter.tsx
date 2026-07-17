import { LogOut, ChevronUp } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { getUserInitials } from "@/controllers/auth/useAuthSessionStore";
import { useSessionController } from "@/controllers/auth/useSessionController";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  // DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { routes } from "@/routes/route-paths";

type SidebarFooterProps = {
  isCollapsed: boolean;
};

function SidebarFooter({ isCollapsed }: SidebarFooterProps) {
  const navigate = useNavigate();
  const { user, logout } = useSessionController();

  const displayName = user?.nombre ?? "Usuario";
  const displayRole = user?.rol
    ? user.rol.charAt(0).toUpperCase() + user.rol.slice(1)
    : "Invitado";
  const initials = getUserInitials(displayName);

  const handleLogout = () => {
    logout();
    navigate(routes.auth.login, { replace: true });
  };

  const trigger = (
    <DropdownMenuTrigger asChild>
      <Button
        type="button"
        variant="ghost"
        className={cn(
          "h-auto w-full rounded-2xl border border-sidebar-border/70 bg-sidebar-accent/40 p-3 text-sidebar-foreground",
          "transition-all duration-300 ease-in-out hover:bg-sidebar-accent",
          isCollapsed ? "justify-center px-0" : "justify-between",
        )}
      >
        <span
          className={cn(
            "flex min-w-0 items-center",
            isCollapsed ? "justify-center" : "gap-3",
          )}
        >
          <Avatar size="sm">
            <AvatarFallback className="bg-primary/15 text-primary">
              {initials}
            </AvatarFallback>
          </Avatar>

          {!isCollapsed && (
            <span className="min-w-0 text-left">
              <span className="block truncate text-sm font-medium">
                {displayName}
              </span>
              <span className="block truncate text-xs text-muted-foreground">
                {displayRole}
              </span>
            </span>
          )}
        </span>

        {!isCollapsed && (
          <ChevronUp className="size-4 shrink-0 text-muted-foreground" />
        )}
      </Button>
    </DropdownMenuTrigger>
  );

  return (
    <DropdownMenu>
      {isCollapsed ? (
        <Tooltip>
          <TooltipTrigger asChild>{trigger}</TooltipTrigger>
          <TooltipContent side="right" sideOffset={12}>
            {displayName}
          </TooltipContent>
        </Tooltip>
      ) : (
        trigger
      )}

      <DropdownMenuContent
        side="top"
        align="start"
        className="w-56 rounded-2xl border border-sidebar-border bg-popover"
      >
        {/* <DropdownMenuLabel>Cuenta</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <User className="size-4" />
          Perfil
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Settings className="size-4" />
          Configuración
        </DropdownMenuItem> */}
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onClick={handleLogout}>
          <LogOut className="size-4" />
          Cerrar sesión
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default SidebarFooter;
