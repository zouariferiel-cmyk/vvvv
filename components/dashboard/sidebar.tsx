"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import {
  Activity,
  AlertTriangle,
  BarChart3,
  Brain,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clipboard,
  Database,
  FileText,
  Gauge,
  GanttChart,
  Heart,
  Home,
  Kanban,
  Menu,
  Package,
  Settings,
  Shield,
  ShieldCheck,
  Sparkles,
  Users,
  Wrench,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useI18n } from "@/lib/i18n"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

interface NavItem {
  label: string
  icon: typeof Home
  href?: string
  children?: { label: string; href: string; icon?: typeof Home; roles?: string[] }[]
  roles?: string[]
}

export function DashboardSidebar() {
  const { t, language } = useI18n()
  const { user, isAuthenticated, isLoading } = useAuth()
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)
  const [expandedItems, setExpandedItems] = useState<string[]>(["planning", "ai", "bi", "admin"])
  const [mobileOpen, setMobileOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [meterAlertCount, setMeterAlertCount] = useState(0)

  const isMaintenanceStaff = user?.hasRole('ADMIN', 'MAINTENANCE_MANAGER') ?? false
  const isRtl = language === 'ar'

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024)
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!isAuthenticated || !isMaintenanceStaff) return

    const checkMeters = async () => {
      try {
        const { metersApi } = await import("@/lib/api/meters")
        const { mapMeterResponseToUiCard } = await import("@/lib/adapters")
        const meters = await metersApi.getAll()
        const uiM = meters.map(mapMeterResponseToUiCard)
        const count = uiM.filter(m => m.status === 'warning' || m.status === 'critical').length
        setMeterAlertCount(count)
      } catch (e) {
        console.error("Sidebar meter check failed", e)
      }
    }

    checkMeters()
    const interval = setInterval(checkMeters, 60000)
    return () => clearInterval(interval)
  }, [isAuthenticated, isMaintenanceStaff])

  const navItems: NavItem[] = [
    { label: t("dashboard"), icon: Home, href: "/dashboard" },
    { label: t("equipment"), icon: Database, href: "/equipment" },
    { label: t("claims"), icon: AlertTriangle, href: "/claims", roles: ["ADMIN", "MAINTENANCE_MANAGER"] },
    { label: t("workOrders"), icon: Wrench, href: "/work-orders", roles: ["ADMIN", "MAINTENANCE_MANAGER", "TECHNICIAN", "FINANCE_MANAGER"] },
    { label: t("tasks"), icon: Clipboard, href: "/tasks", roles: ["ADMIN", "MAINTENANCE_MANAGER", "TECHNICIAN"] },
    {
      label: t("planning"),
      icon: Calendar,
      children: [
        { label: t("kanban"), href: "/planning/kanban", icon: Kanban },
        { label: t("calendar"), href: "/planning/calendar", icon: Calendar },
        { label: t("regulatoryPlans"), href: "/planning/regulatory", icon: ShieldCheck },
        { label: t("gantt"), href: "/planning/gantt", icon: GanttChart },
      ],
      roles: ["ADMIN", "MAINTENANCE_MANAGER", "TECHNICIAN"],
    },
    { label: t("meters"), icon: Gauge, href: "/meters", roles: ["ADMIN", "MAINTENANCE_MANAGER", "TECHNICIAN"] },
    { label: t("inventory"), icon: Package, href: "/inventory", roles: ["ADMIN", "MAINTENANCE_MANAGER", "TECHNICIAN", "FINANCE_MANAGER"] },
    {
      label: t("ai"),
      icon: Brain,
      children: [
        { label: t("prioritization"), href: "/ai/prioritization", icon: Sparkles },
        { label: t("predictive"), href: "/ai/predictive", icon: Activity },
        { label: t("failureAnalysis"), href: "/ai/failure-analysis", icon: AlertTriangle },
      ],
      roles: ["ADMIN", "MAINTENANCE_MANAGER"],
    },
    {
      label: t("bi"),
      icon: BarChart3,
      children: [
        { label: t("executive"), href: "/bi/executive", icon: BarChart3 },
        { label: t("maintenance"), href: "/bi/maintenance", icon: Wrench },
      ],
      roles: ["ADMIN", "MAINTENANCE_MANAGER", "FINANCE_MANAGER"],
    },
    {
      label: t("admin"),
      icon: Shield,
      children: [
        { label: t("users"), href: "/admin/users", icon: Users, roles: ["ADMIN"] },
        { label: t("roles"), href: "/admin/roles", icon: Shield, roles: ["ADMIN"] },
        { label: t("referenceData"), href: "/admin/reference-data", icon: Database, roles: ["ADMIN", "MAINTENANCE_MANAGER"] },
        { label: t("rulesThresholds"), href: "/admin/rules-thresholds", icon: Settings, roles: ["ADMIN"] },
        { label: t("auditLogs"), href: "/admin/audit-logs", icon: FileText, roles: ["ADMIN"] },
      ],
      roles: ["ADMIN", "MAINTENANCE_MANAGER"],
    },
  ]

  const toggleExpanded = (label: string) => {
    setExpandedItems((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    )
  }

  const isActive = (href: string) => pathname === href
  const isParentActive = (children?: { href: string }[]) =>
    children?.some((child) => pathname === child.href)

  const canAccess = (roles?: string[]) => {
    if (!roles) return true
    if (isLoading) return true
    if (!isAuthenticated || !user) return false
    return user.hasRole(...roles)
  }

  // Nav item wrapper with tooltip for collapsed mode
  const NavItemWrapper = ({ children, label, href, collapsed: isCollapsed }: { 
    children: React.ReactNode; 
    label: string; 
    href?: string;
    collapsed: boolean;
  }) => {
    if (!isCollapsed) return <>{children}</>
    
    return (
      <Tooltip delayDuration={0}>
        <TooltipTrigger asChild>
          {children}
        </TooltipTrigger>
        <TooltipContent side={isRtl ? "left" : "right"} className="text-xs">
          {label}
        </TooltipContent>
      </Tooltip>
    )
  }

  const SidebarContent = () => (
    <TooltipProvider>
      <div className="flex h-full flex-col" dir={isRtl ? 'rtl' : 'ltr'}>
        {/* Logo - Compact with glow effect */}
        <div className="flex h-12 items-center justify-between border-b border-sidebar-border/60 px-3">
          <Link href="/dashboard" className="group flex items-center gap-2.5">
            <motion.div 
              className="relative flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary/80 shadow-sm"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
            >
              <Heart className="h-3.5 w-3.5 text-primary-foreground" />
              <div className="absolute inset-0 rounded-lg bg-primary/20 opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-100" />
            </motion.div>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, x: -4 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="text-sm font-semibold tracking-tight text-sidebar-foreground"
              >
                MedCare
              </motion.span>
            )}
          </Link>
          {!isMobile && (
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setCollapsed(!collapsed)}
                className="h-6 w-6 text-muted-foreground hover:text-foreground"
              >
                {collapsed ? (
                  <ChevronRight className="h-3.5 w-3.5" />
                ) : (
                  <ChevronLeft className="h-3.5 w-3.5" />
                )}
              </Button>
            </motion.div>
          )}
        </div>

        {/* Navigation - Compact with premium hover effects */}
        <ScrollArea className="flex-1 min-h-0 px-2 py-3">
          <nav className="space-y-0.5">
            {navItems.map((item, index) => {
              if (!canAccess(item.roles)) return null

              if (item.children) {
                const isExpanded = expandedItems.includes(item.label)
                const parentActive = isParentActive(item.children)

                return (
                  <motion.div 
                    key={item.label}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.02, duration: 0.2 }}
                  >
                    <NavItemWrapper label={item.label} collapsed={collapsed}>
                      <button
                        onClick={() => toggleExpanded(item.label)}
                        className={cn(
                          "group relative flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-[13px] font-medium transition-all duration-200",
                          parentActive
                            ? "bg-sidebar-accent text-sidebar-accent-foreground"
                            : "text-sidebar-foreground/80 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"
                        )}
                      >
                        {parentActive && (
                          <motion.div 
                            layoutId="activeIndicator"
                            className={cn(
                              "absolute top-1 bottom-1 w-0.5 rounded-full bg-sidebar-primary",
                              isRtl ? "right-0" : "left-0"
                            )}
                          />
                        )}
                        <div className="flex items-center gap-2.5">
                          <item.icon className={cn(
                            "h-4 w-4 shrink-0 transition-colors duration-200",
                            parentActive ? "text-sidebar-primary" : "text-sidebar-foreground/60 group-hover:text-sidebar-foreground/80"
                          )} />
                          {!collapsed && <span className="truncate">{item.label}</span>}
                        </div>
                        {!collapsed && (
                          <motion.div
                            animate={{ rotate: isExpanded ? 180 : 0 }}
                            transition={{ duration: 0.2, ease: "easeInOut" }}
                          >
                            <ChevronDown className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                          </motion.div>
                        )}
                      </button>
                    </NavItemWrapper>
                    <AnimatePresence>
                      {isExpanded && !collapsed && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2, ease: "easeInOut" }}
                          className={cn(
                            "mt-1 space-y-0.5 overflow-hidden",
                            isRtl ? "mr-3 pr-2.5 border-r border-sidebar-border/40" : "ml-3 pl-2.5 border-l border-sidebar-border/40"
                          )}
                        >
                          {item.children.map((child, childIndex) => {
                            if (!canAccess(child.roles)) return null
                            return (
                              <motion.div
                                key={child.href}
                                initial={{ opacity: 0, x: -4 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: childIndex * 0.03, duration: 0.15 }}
                              >
                                <Link
                                  href={child.href}
                                  className={cn(
                                    "group relative flex items-center gap-2 rounded-md px-2.5 py-1.5 text-xs transition-all duration-200",
                                    isActive(child.href)
                                      ? "bg-sidebar-primary/10 text-sidebar-primary font-medium"
                                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                                  )}
                                >
                                  {child.icon && (
                                    <child.icon className={cn(
                                      "h-3.5 w-3.5 shrink-0 transition-colors duration-200",
                                      isActive(child.href) ? "text-sidebar-primary" : "text-sidebar-foreground/50 group-hover:text-sidebar-foreground/70"
                                    )} />
                                  )}
                                  <span className="truncate">{child.label}</span>
                                </Link>
                              </motion.div>
                            )
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )
              }

              return (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.02, duration: 0.2 }}
                >
                  <NavItemWrapper label={item.label} href={item.href} collapsed={collapsed}>
                    <Link
                      href={item.href!}
                      className={cn(
                        "group relative flex items-center justify-between rounded-md px-2.5 py-1.5 text-[13px] font-medium transition-all duration-200",
                        isActive(item.href!)
                          ? "bg-sidebar-accent text-sidebar-foreground"
                          : "text-sidebar-foreground/80 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"
                      )}
                    >
                      {isActive(item.href!) && (
                        <motion.div 
                          layoutId="activeIndicatorMain"
                          className={cn(
                            "absolute top-1 bottom-1 w-0.5 rounded-full bg-sidebar-primary",
                            isRtl ? "right-0" : "left-0"
                          )}
                        />
                      )}
                      <div className="flex items-center gap-2.5">
                        <div className="relative">
                          <item.icon className={cn(
                            "h-4 w-4 shrink-0 transition-colors duration-200",
                            isActive(item.href!) ? "text-sidebar-primary" : "text-sidebar-foreground/60 group-hover:text-sidebar-foreground/80"
                          )} />
                          {collapsed && item.href === '/meters' && meterAlertCount > 0 && (
                            <motion.div 
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="absolute -right-1.5 -top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-destructive text-[8px] font-bold text-white shadow-sm"
                            >
                              {meterAlertCount > 9 ? '9+' : meterAlertCount}
                            </motion.div>
                          )}
                        </div>
                        {!collapsed && <span className="truncate">{item.label}</span>}
                      </div>
                      {!collapsed && item.href === '/meters' && meterAlertCount > 0 && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", stiffness: 400, damping: 15 }}
                          className="flex h-5 min-w-5 items-center justify-center rounded-full bg-destructive px-1.5 text-[10px] font-semibold text-white shadow-sm"
                        >
                          {meterAlertCount > 99 ? '99+' : meterAlertCount}
                        </motion.div>
                      )}
                    </Link>
                  </NavItemWrapper>
                </motion.div>
              )
            })}
          </nav>
        </ScrollArea>

        {/* Settings - Compact with hover effect */}
        <div className="border-t border-sidebar-border/60 p-2">
          <NavItemWrapper label={t("settings")} href="/settings" collapsed={collapsed}>
            <Link
              href="/settings"
              className={cn(
                "group relative flex items-center gap-2.5 rounded-md px-2.5 py-1.5 text-[13px] font-medium transition-all duration-200",
                isActive("/settings")
                  ? "bg-sidebar-accent text-sidebar-foreground"
                  : "text-sidebar-foreground/80 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"
              )}
            >
              {isActive("/settings") && (
                <motion.div 
                  layoutId="activeIndicatorSettings"
                  className={cn(
                    "absolute top-1 bottom-1 w-0.5 rounded-full bg-sidebar-primary",
                    isRtl ? "right-0" : "left-0"
                  )}
                />
              )}
              <Settings className={cn(
                "h-4 w-4 shrink-0 transition-all duration-200",
                isActive("/settings") ? "text-sidebar-primary" : "text-sidebar-foreground/60 group-hover:text-sidebar-foreground/80 group-hover:rotate-45"
              )} />
              {!collapsed && <span>{t("settings")}</span>}
            </Link>
          </NavItemWrapper>
        </div>
      </div>
    </TooltipProvider>
  )

  if (isMobile) {
    return (
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className={cn(
              "fixed top-2.5 z-40 h-9 w-9 lg:hidden shadow-sm",
              isRtl ? "right-2.5" : "left-2.5"
            )}
          >
            <Menu className="h-4 w-4" />
          </Button>
        </SheetTrigger>
        <SheetContent side={isRtl ? "right" : "left"} className="w-56 p-0">
          <SheetHeader className="sr-only">
            <SheetTitle>Navigation</SheetTitle>
            <SheetDescription>Dashboard navigation menu</SheetDescription>
          </SheetHeader>
          <SidebarContent />
        </SheetContent>
      </Sheet>
    )
  }

  return (
    <motion.aside
      initial={{ x: isRtl ? 20 : -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={cn(
        "sticky top-0 z-40 flex h-screen flex-col border-sidebar-border/60 bg-sidebar transition-all duration-300 ease-out shrink-0",
        collapsed ? "w-14" : "w-56",
        isRtl ? "border-l" : "border-r"
      )}
    >
      <SidebarContent />
    </motion.aside>
  )
}
