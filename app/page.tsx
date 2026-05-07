"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import {
  Activity,
  AlertTriangle,
  BarChart3,
  Brain,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clipboard,
  Clock,
  Cpu,
  Database,
  FileText,
  Gauge,
  Heart,
  LineChart,
  Package,
  Settings,
  Shield,
  Sparkles,
  Target,
  TrendingUp,
  Wrench,
  Zap,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useI18n, LanguageSwitcher } from "@/lib/i18n"
import { AnimatedSection, AnimatedCard, StaggerContainer, fadeInUpItem, BlurFade, FadeInView, ScaleOnHover } from "@/components/ui/motion-fade"

export default function LandingPage() {
  const { t } = useI18n()

  const features = [
    {
      icon: Database,
      title: t("equipmentRegistry"),
      description: t("equipmentRegistryDesc"),
      color: "from-primary to-primary/70",
    },
    {
      icon: AlertTriangle,
      title: t("incidentWorkflow"),
      description: t("incidentWorkflowDesc"),
      color: "from-accent to-accent/70",
    },
    {
      icon: Wrench,
      title: t("workOrderManagement"),
      description: t("workOrderManagementDesc"),
      color: "from-info to-info/70",
    },
    {
      icon: Clipboard,
      title: t("taskChecklists"),
      description: t("taskChecklistsDesc"),
      color: "from-secondary to-secondary/70",
    },
    {
      icon: Calendar,
      title: t("planningCalendar"),
      description: t("planningCalendarDesc"),
      color: "from-chart-1 to-chart-1/70",
    },
    {
      icon: Gauge,
      title: t("metersThresholds"),
      description: t("metersThresholdsDesc"),
      color: "from-chart-2 to-chart-2/70",
    },
    {
      icon: Package,
      title: t("sparePartsStock"),
      description: t("sparePartsStockDesc"),
      color: "from-chart-3 to-chart-3/70",
    },
    {
      icon: Brain,
      title: t("aiPrioritization"),
      description: t("aiPrioritizationDesc"),
      color: "from-primary to-accent",
    },
    {
      icon: Sparkles,
      title: t("predictiveMaintenance"),
      description: t("predictiveMaintenanceDesc"),
      color: "from-accent to-secondary",
    },
    {
      icon: BarChart3,
      title: t("biDashboards"),
      description: t("biDashboardsDesc"),
      color: "from-info to-primary",
    },
  ]

  const kpis = [
    {
      label: t("mtbf"),
      fullLabel: t("mtbfFull"),
      value: "720",
      unit: t("hours"),
      trend: "+12%",
      icon: Clock,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      label: t("mttr"),
      fullLabel: t("mttrFull"),
      value: "4.5",
      unit: t("hours"),
      trend: "-18%",
      icon: Wrench,
      color: "text-accent",
      bgColor: "bg-accent/10",
    },
    {
      label: t("availabilityRate"),
      fullLabel: t("availabilityRate"),
      value: "98.5",
      unit: "%",
      trend: "+2.3%",
      icon: Target,
      color: "text-secondary",
      bgColor: "bg-secondary/10",
    },
    {
      label: t("correctivePreventiveRatio"),
      fullLabel: t("correctivePreventiveRatio"),
      value: "35/65",
      unit: "%",
      trend: "-5%",
      icon: Activity,
      color: "text-info",
      bgColor: "bg-info/10",
    },
    {
      label: t("maintenanceCostEquipment"),
      fullLabel: t("maintenanceCostEquipment"),
      value: "$2,450",
      unit: "/year",
      trend: "-8%",
      icon: TrendingUp,
      color: "text-chart-1",
      bgColor: "bg-chart-1/10",
    },
    {
      label: t("maintenanceCostService"),
      fullLabel: t("maintenanceCostService"),
      value: "$12,500",
      unit: "/year",
      trend: "-12%",
      icon: LineChart,
      color: "text-chart-3",
      bgColor: "bg-chart-3/10",
    },
  ]

  const testimonials = [
    {
      quote: "MedCare GMAO has transformed our maintenance operations. Equipment downtime reduced by 40%.",
      author: "Dr. Marie Laurent",
      role: "Chief Medical Officer",
      hospital: "Central University Hospital",
    },
    {
      quote: "The AI-powered predictive maintenance has saved us over $500,000 in emergency repairs.",
      author: "Jean-Pierre Dubois",
      role: "Facilities Director",
      hospital: "North Regional Medical Center",
    },
    {
      quote: "Finally, a CMMS that understands hospital workflows. Our team adopted it within weeks.",
      author: "Sophie Bernard",
      role: "Biomedical Engineering Manager",
      hospital: "Children's Hospital Network",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <ScaleOnHover scale={1.05}>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-lg shadow-primary/20">
                <Heart className="h-5 w-5 text-primary-foreground" />
              </div>
            </ScaleOnHover>
            <span className="text-xl font-bold tracking-tight text-foreground">
              MedCare <span className="text-primary">GMAO</span>
            </span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {[
              { href: "#features", label: t("features") },
              { href: "#kpis", label: t("kpiPreview") },
              { href: "#testimonials", label: t("testimonials") },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <Link href="/login">
              <Button variant="ghost" className="hidden sm:flex hover:bg-muted/50 transition-colors">
                {t("signIn")}
              </Button>
            </Link>
            <Link href="/login">
              <Button className="shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-0.5 transition-all duration-300 bg-primary hover:bg-primary/90 text-primary-foreground">
                {t("requestDemo")}
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pb-20 pt-32 sm:pb-32 sm:pt-40">
        <div className="absolute inset-0 -z-10">
          <div className="absolute left-1/4 top-0 h-[600px] w-[600px] rounded-full bg-primary/10 blur-3xl dark:bg-primary/5 animate-pulse-soft" style={{ animationDelay: "0s" }} />
          <div className="absolute right-1/4 top-1/4 h-[500px] w-[500px] rounded-full bg-accent/10 blur-3xl dark:bg-accent/5 animate-pulse-soft" style={{ animationDelay: "1s" }} />
          <div className="absolute bottom-0 left-1/2 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-secondary/10 blur-3xl dark:bg-secondary/5 animate-pulse-soft" style={{ animationDelay: "2s" }} />
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.03] dark:opacity-[0.05]" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <BlurFade delay={0.1}>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 shadow-sm backdrop-blur-md">
                <Sparkles className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium text-primary">{t("aiPoweredMaintenance")}</span>
              </div>
            </BlurFade>

            <BlurFade delay={0.2}>
              <h1 className="mx-auto max-w-4xl text-balance-tight text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
                {t("heroTitle")}
              </h1>
            </BlurFade>

            <BlurFade delay={0.3}>
              <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
                {t("heroSubtitle")}
              </p>
            </BlurFade>

            <BlurFade delay={0.4}>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link href="/login">
                  <ScaleOnHover scale={1.03}>
                    <Button size="lg" className="h-12 w-full sm:w-auto gap-2 bg-gradient-to-r from-primary to-accent px-8 text-primary-foreground shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all duration-300">
                      {t("requestDemo")}
                      <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Button>
                  </ScaleOnHover>
                </Link>
                <Link href="/dashboard">
                  <ScaleOnHover scale={1.03}>
                    <Button size="lg" variant="outline" className="h-12 w-full sm:w-auto gap-2 px-8 border-border hover:bg-muted transition-all duration-300">
                      {t("exploreDashboard")}
                      <BarChart3 className="h-4 w-4" />
                    </Button>
                  </ScaleOnHover>
                </Link>
              </div>
            </BlurFade>

            <BlurFade delay={0.6}>
              <div className="mt-16 grid grid-cols-2 gap-6 sm:gap-8 border-t border-border/60 pt-8 sm:grid-cols-4">
                {[
                  { value: "500+", label: t("hospitals") },
                  { value: "50,000+", label: t("equipmentManaged") },
                  { value: "99.9%", label: t("uptime") },
                  { value: "40%", label: t("downtimeReduction") },
                ].map((stat, i) => (
                  <ScaleOnHover key={stat.label} scale={1.05}>
                    <div className="group cursor-default">
                      <div className="text-2xl font-bold tracking-tight text-foreground transition-all duration-300 group-hover:text-primary sm:text-3xl">
                        {stat.value}
                      </div>
                      <div className="text-[11px] sm:text-sm text-muted-foreground transition-colors duration-300 group-hover:text-foreground/80 mt-1">
                        {stat.label}
                      </div>
                    </div>
                  </ScaleOnHover>
                ))}
              </div>
            </BlurFade>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="border-t border-border/50 bg-muted/20 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInView className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{t("features")}</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              {t("hospitalGradeMaintenance")}
            </p>
          </FadeInView>

          <StaggerContainer className="mt-12 sm:mt-16 grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {features.map((feature, index) => (
              <motion.div key={feature.title} variants={fadeInUpItem} className="h-full">
                <Card variant="glass" hover="lift" className="group h-full cursor-pointer flex flex-col">
                  <CardContent className="flex flex-col p-4 sm:p-5 flex-1">
                    <div className={`mb-3 inline-flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-gradient-to-br ${feature.color} shadow-sm transition-transform duration-300 group-hover:scale-110`}>
                      <feature.icon className="h-5 w-5 sm:h-6 sm:w-6 text-primary-foreground" />
                    </div>
                    <h3 className="mb-1.5 font-semibold text-foreground text-sm sm:text-base leading-tight">{feature.title}</h3>
                    <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground line-clamp-3 sm:line-clamp-none">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* KPI Section */}
      <section id="kpis" className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInView className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{t("kpiPreview")}</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              {t("trackMetrics")}
            </p>
          </FadeInView>

          <StaggerContainer className="mt-12 sm:mt-16 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
            {kpis.map((kpi, index) => (
              <motion.div key={kpi.label} variants={fadeInUpItem}>
                <Card variant="default" hover="glow" className="kpi-glow group h-full">
                  <CardContent className="p-4 sm:p-5">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="space-y-1.5 flex-1">
                        <p className="text-[11px] sm:text-sm font-medium text-muted-foreground leading-tight">{kpi.fullLabel}</p>
                        <div className="flex items-baseline gap-1 sm:gap-2">
                          <span className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground transition-colors duration-300 group-hover:text-primary">{kpi.value}</span>
                          <span className="text-[10px] sm:text-sm text-muted-foreground">{kpi.unit}</span>
                        </div>
                        <div className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 sm:px-2.5 sm:py-1 text-[10px] sm:text-xs font-medium transition-transform duration-300 group-hover:scale-105 origin-left ${
                          kpi.trend.startsWith("+") ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" : "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400"
                        }`}>
                          {kpi.trend.startsWith("+") ? <TrendingUp className="h-2.5 w-2.5 sm:h-3 sm:w-3" /> : <TrendingUp className="h-2.5 w-2.5 sm:h-3 sm:w-3 rotate-180" />}
                          {kpi.trend}
                        </div>
                      </div>
                      <div className={`hidden sm:flex rounded-xl p-2.5 sm:p-3 ${kpi.bgColor} transition-transform duration-300 group-hover:scale-110 group-hover:shadow-sm`}>
                        <kpi.icon className={`h-5 w-5 sm:h-6 sm:w-6 ${kpi.color}`} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="border-t border-border/50 bg-muted/20 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInView className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{t("testimonials")}</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              {t("trustedByLeading")}
            </p>
          </FadeInView>

          <StaggerContainer className="mt-12 sm:mt-16 flex overflow-x-auto snap-x snap-mandatory gap-4 pb-8 -mx-4 px-4 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:overflow-visible sm:px-0 sm:mx-0 sm:pb-0 scrollbar-hide">
            {testimonials.map((testimonial, index) => (
              <motion.div key={testimonial.author} variants={fadeInUpItem} className="min-w-[280px] sm:min-w-0 snap-center h-full">
                <Card variant="glass" hover="lift" className="group h-full flex flex-col">
                  <CardContent className="flex h-full flex-col p-5 sm:p-6">
                    <div className="mb-4 flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Sparkles key={i} className="h-3.5 w-3.5 sm:h-4 sm:w-4 fill-yellow-400 text-yellow-400 transition-all duration-300 group-hover:scale-110 group-hover:text-yellow-300" style={{ transitionDelay: `${i * 50}ms` }} />
                      ))}
                    </div>
                    <p className="flex-1 leading-relaxed text-muted-foreground text-sm sm:text-base">&ldquo;{testimonial.quote}&rdquo;</p>
                    <div className="mt-5 sm:mt-6 border-t border-border/50 pt-4">
                      <p className="font-semibold text-foreground text-sm sm:text-base">{testimonial.author}</p>
                      <p className="text-xs sm:text-sm text-muted-foreground">{testimonial.role}</p>
                      <p className="text-xs sm:text-sm font-medium text-primary mt-0.5">{testimonial.hospital}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInView>
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary via-primary/90 to-accent px-6 py-12 text-center shadow-2xl shadow-primary/20 sm:px-16 sm:py-20 transition-transform duration-500 hover:scale-[1.01]">
              <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />
              <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-white/10 blur-3xl animate-pulse-soft" />
              <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-white/10 blur-3xl animate-pulse-soft" style={{ animationDelay: "1.5s" }} />
              <div className="relative">
                <h2 className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl text-balance">
                  {t("readyToTransform")}
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-primary-foreground/90 text-balance">
                  {t("joinHospitals")}
                </p>
                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <Link href="/login" className="w-full sm:w-auto">
                    <ScaleOnHover scale={1.05}>
                      <Button size="lg" className="h-12 w-full gap-2 bg-white px-8 text-primary font-semibold shadow-lg hover:bg-white/95 hover:shadow-xl transition-all duration-300">
                        {t("requestDemo")}
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </ScaleOnHover>
                  </Link>
                  <Link href="/dashboard" className="w-full sm:w-auto">
                    <ScaleOnHover scale={1.05}>
                      <Button size="lg" variant="outline" className="h-12 w-full gap-2 border-white/40 px-8 text-primary-foreground hover:bg-white/10 hover:border-white/60 transition-all duration-300">
                        {t("exploreDashboard")}
                      </Button>
                    </ScaleOnHover>
                  </Link>
                </div>
              </div>
            </div>
          </FadeInView>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-muted/20 py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent shadow-lg shadow-primary/20">
                  <Heart className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold tracking-tight text-foreground">
                  MedCare <span className="text-primary">GMAO</span>
                </span>
              </div>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
                {t("leadingCmms")}
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-foreground">{t("product")}</h3>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li><Link href="#features" className="transition-colors duration-200 hover:text-foreground">Features</Link></li>
                <li><Link href="#kpis" className="transition-colors duration-200 hover:text-foreground">KPIs</Link></li>
                <li><Link href="/dashboard" className="transition-colors duration-200 hover:text-foreground">Dashboard</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-foreground">{t("modules")}</h3>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li><Link href="/equipment" className="transition-colors duration-200 hover:text-foreground">{t("equipment")}</Link></li>
                <li><Link href="/claims" className="transition-colors duration-200 hover:text-foreground">{t("claims")}</Link></li>
                <li><Link href="/work-orders" className="transition-colors duration-200 hover:text-foreground">{t("workOrders")}</Link></li>
                <li><Link href="/inventory" className="transition-colors duration-200 hover:text-foreground">{t("inventory")}</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-foreground">{t("support")}</h3>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="transition-colors duration-200 hover:text-foreground">{t("contact")}</Link></li>
                <li><Link href="#" className="transition-colors duration-200 hover:text-foreground">{t("security")}</Link></li>
                <li><Link href="#" className="transition-colors duration-200 hover:text-foreground">{t("privacyPolicy")}</Link></li>
                <li><Link href="#" className="transition-colors duration-200 hover:text-foreground">{t("termsOfService")}</Link></li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/50 pt-8 sm:flex-row">
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} MedCare GMAO. {t("allRightsReserved")}.
            </p>
            <div className="flex items-center gap-4">
              <Shield className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">{t("soc2Certified")}</span>
              <CheckCircle2 className="h-5 w-5 text-emerald-500" />
              <span className="text-sm text-muted-foreground">{t("hipaaCompliant")}</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
