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
import { AnimatedSection, AnimatedCard, StaggerContainer, fadeInUpItem, BlurFade, BlurFadeText, CountUp, FloatingElement } from "@/components/ui/motion-fade"

export default function LandingPage() {
  const { t } = useI18n()

  const features = [
    {
      icon: Database,
      title: t("equipmentRegistry"),
      description: t("equipmentRegistryDesc"),
      color: "from-violet-500 to-purple-600",
    },
    {
      icon: AlertTriangle,
      title: t("incidentWorkflow"),
      description: t("incidentWorkflowDesc"),
      color: "from-orange-500 to-red-500",
    },
    {
      icon: Wrench,
      title: t("workOrderManagement"),
      description: t("workOrderManagementDesc"),
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Clipboard,
      title: t("taskChecklists"),
      description: t("taskChecklistsDesc"),
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Calendar,
      title: t("planningCalendar"),
      description: t("planningCalendarDesc"),
      color: "from-pink-500 to-rose-500",
    },
    {
      icon: Gauge,
      title: t("metersThresholds"),
      description: t("metersThresholdsDesc"),
      color: "from-amber-500 to-yellow-500",
    },
    {
      icon: Package,
      title: t("sparePartsStock"),
      description: t("sparePartsStockDesc"),
      color: "from-teal-500 to-cyan-500",
    },
    {
      icon: Brain,
      title: t("aiPrioritization"),
      description: t("aiPrioritizationDesc"),
      color: "from-indigo-500 to-violet-500",
    },
    {
      icon: Sparkles,
      title: t("predictiveMaintenance"),
      description: t("predictiveMaintenanceDesc"),
      color: "from-fuchsia-500 to-pink-500",
    },
    {
      icon: BarChart3,
      title: t("biDashboards"),
      description: t("biDashboardsDesc"),
      color: "from-sky-500 to-blue-500",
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
      color: "text-violet-600",
      bgColor: "bg-violet-50",
    },
    {
      label: t("mttr"),
      fullLabel: t("mttrFull"),
      value: "4.5",
      unit: t("hours"),
      trend: "-18%",
      icon: Wrench,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
    {
      label: t("availabilityRate"),
      fullLabel: t("availabilityRate"),
      value: "98.5",
      unit: "%",
      trend: "+2.3%",
      icon: Target,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
    },
    {
      label: t("correctivePreventiveRatio"),
      fullLabel: t("correctivePreventiveRatio"),
      value: "35/65",
      unit: "%",
      trend: "-5%",
      icon: Activity,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      label: t("maintenanceCostEquipment"),
      fullLabel: t("maintenanceCostEquipment"),
      value: "$2,450",
      unit: "/year",
      trend: "-8%",
      icon: TrendingUp,
      color: "text-pink-600",
      bgColor: "bg-pink-50",
    },
    {
      label: t("maintenanceCostService"),
      fullLabel: t("maintenanceCostService"),
      value: "$12,500",
      unit: "/year",
      trend: "-12%",
      icon: LineChart,
      color: "text-cyan-600",
      bgColor: "bg-cyan-50",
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
      <motion.nav 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/85 backdrop-blur-xl supports-[backdrop-filter]:bg-background/70"
      >
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="group flex items-center gap-2.5">
            <motion.div 
              whileHover={{ scale: 1.05, rotate: 3 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/80 shadow-md"
            >
              <Heart className="h-4.5 w-4.5 text-primary-foreground" />
              <div className="absolute inset-0 rounded-xl bg-primary/30 opacity-0 blur-lg transition-opacity duration-300 group-hover:opacity-100" />
            </motion.div>
            <span className="text-lg font-semibold tracking-tight text-foreground">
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
              <Button variant="ghost" className="hidden sm:flex">
                {t("signIn")}
              </Button>
            </Link>
            <Link href="/login">
              <Button className="shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-shadow duration-300">
                {t("requestDemo")}
              </Button>
            </Link>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pb-16 pt-24 sm:pb-24 sm:pt-32 lg:pb-32 lg:pt-36">
        <div className="absolute inset-0 -z-10">
          <FloatingElement duration={6} distance={15} className="absolute left-1/4 top-0">
            <div className="h-[400px] w-[400px] sm:h-[500px] sm:w-[500px] rounded-full bg-primary/10 blur-3xl dark:bg-primary/5" />
          </FloatingElement>
          <FloatingElement duration={8} distance={20} className="absolute right-1/4 top-1/4">
            <div className="h-[350px] w-[350px] sm:h-[450px] sm:w-[450px] rounded-full bg-accent/10 blur-3xl dark:bg-accent/5" />
          </FloatingElement>
          <FloatingElement duration={7} distance={12} className="absolute bottom-0 left-1/2 -translate-x-1/2">
            <div className="h-[450px] w-[450px] sm:h-[550px] sm:w-[550px] rounded-full bg-secondary/20 blur-3xl dark:bg-secondary/10" />
          </FloatingElement>
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.02] dark:opacity-[0.03]" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.12 } },
            }}
            className="text-center"
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] } },
              }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/60 bg-muted/50 px-4 py-2 shadow-sm"
            >
              <Sparkles className="h-4 w-4 text-violet-600" />
              <span className="text-sm font-medium text-muted-foreground">{t("aiPoweredMaintenance")}</span>
            </motion.div>

            <motion.h1
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } },
              }}
              className="mx-auto max-w-4xl text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1]"
            >
              {t("heroTitle")}
            </motion.h1>

            <motion.p
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] } },
              }}
              className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl"
            >
              {t("heroSubtitle")}
            </motion.p>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] } },
              }}
              className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <Link href="/login">
                <Button size="lg" className="h-12 gap-2 bg-gradient-to-r from-violet-600 to-purple-600 px-8 text-primary-foreground shadow-lg shadow-violet-600/25 hover:shadow-xl hover:shadow-violet-600/30 hover:from-violet-700 hover:to-purple-700 transition-all duration-300">
                  {t("requestDemo")}
                  <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button size="lg" variant="outline" className="h-12 gap-2 px-8 border-border/60 hover:bg-muted/30 transition-all duration-300">
                  {t("exploreDashboard")}
                  <BarChart3 className="h-4 w-4" />
                </Button>
              </Link>
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] } },
              }}
              className="mt-12 grid grid-cols-2 gap-6 border-t border-border/40 pt-8 sm:grid-cols-4 sm:mt-16 sm:gap-8"
            >
              {[
                { value: 500, suffix: "+", label: t("hospitals") },
                { value: 50000, suffix: "+", label: t("equipmentManaged"), format: "50,000" },
                { value: 99.9, suffix: "%", label: t("uptime"), decimals: 1 },
                { value: 40, suffix: "%", label: t("downtimeReduction") },
              ].map((stat, i) => (
                <div key={stat.label} className="group text-center sm:text-left">
                  <div className="text-xl font-bold tracking-tight text-foreground transition-all duration-300 group-hover:text-primary sm:text-2xl lg:text-3xl">
                    <CountUp 
                      end={stat.value} 
                      suffix={stat.suffix} 
                      decimals={stat.decimals || 0}
                      delay={0.5 + i * 0.1}
                      duration={1.8}
                    />
                  </div>
                  <div className="text-xs sm:text-sm text-muted-foreground transition-colors duration-300 group-hover:text-foreground/80">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="border-t border-border/40 bg-muted/20 py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BlurFade delay={0.1} className="text-center">
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">{t("features")}</h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg max-w-2xl mx-auto">
              {t("hospitalGradeMaintenance")}
            </p>
          </BlurFade>

          <StaggerContainer className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 sm:mt-12 lg:mt-14" staggerDelay={0.04}>
            {features.map((feature, index) => (
              <motion.div key={feature.title} variants={fadeInUpItem}>
                <Card className="group h-full cursor-pointer border-border/40 bg-card/70 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-premium-lg hover:border-primary/20">
                  <CardContent className="flex h-full flex-col p-5">
                    <motion.div 
                      whileHover={{ scale: 1.1, rotate: 3 }}
                      transition={{ type: "spring", stiffness: 400, damping: 15 }}
                      className={`mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br ${feature.color} shadow-md`}
                    >
                      <feature.icon className="h-5 w-5 text-primary-foreground" />
                    </motion.div>
                    <h3 className="mb-1.5 text-sm font-semibold text-foreground">{feature.title}</h3>
                    <p className="text-xs leading-relaxed text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* KPI Section */}
      <section id="kpis" className="py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BlurFade delay={0.1} className="text-center">
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">{t("kpiPreview")}</h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg max-w-2xl mx-auto">
              {t("trackMetrics")}
            </p>
          </BlurFade>

          <StaggerContainer className="mt-10 grid gap-4 grid-cols-2 lg:grid-cols-3 sm:mt-12" staggerDelay={0.05}>
            {kpis.map((kpi, index) => (
              <motion.div key={kpi.label} variants={fadeInUpItem}>
                <Card className="group overflow-hidden border-border/40 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-premium-lg">
                  <CardContent className="p-4 sm:p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1.5 min-w-0 flex-1">
                        <p className="text-xs sm:text-sm font-medium text-muted-foreground truncate">{kpi.fullLabel}</p>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-foreground transition-colors duration-300 group-hover:text-primary">{kpi.value}</span>
                          <span className="text-xs sm:text-sm text-muted-foreground">{kpi.unit}</span>
                        </div>
                        <div className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] sm:text-xs font-medium transition-all duration-300 group-hover:scale-105 ${
                          kpi.trend.startsWith("+") ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" : "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400"
                        }`}>
                          {kpi.trend.startsWith("+") ? <TrendingUp className="h-2.5 w-2.5 sm:h-3 sm:w-3" /> : <TrendingUp className="h-2.5 w-2.5 sm:h-3 sm:w-3 rotate-180" />}
                          {kpi.trend}
                        </div>
                      </div>
                      <motion.div 
                        whileHover={{ scale: 1.1 }}
                        transition={{ type: "spring", stiffness: 400, damping: 15 }}
                        className={`rounded-lg p-2 sm:p-2.5 ${kpi.bgColor} dark:bg-opacity-20 shrink-0`}
                      >
                        <kpi.icon className={`h-5 w-5 sm:h-6 sm:w-6 ${kpi.color}`} />
                      </motion.div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="border-t border-border/40 bg-muted/20 py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BlurFade delay={0.1} className="text-center">
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">{t("testimonials")}</h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg max-w-2xl mx-auto">
              {t("trustedByLeading")}
            </p>
          </BlurFade>

          <StaggerContainer className="mt-10 grid gap-4 sm:gap-5 lg:grid-cols-3 sm:mt-12" staggerDelay={0.06}>
            {testimonials.map((testimonial, index) => (
              <motion.div key={testimonial.author} variants={fadeInUpItem}>
                <Card className="group h-full border-border/40 bg-card/70 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-premium-lg hover:border-primary/20">
                  <CardContent className="flex h-full flex-col p-5">
                    <div className="mb-3 flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <motion.div key={i} whileHover={{ scale: 1.2 }} transition={{ type: "spring", stiffness: 400, damping: 15 }}>
                          <Sparkles className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                        </motion.div>
                      ))}
                    </div>
                    <p className="flex-1 text-sm leading-relaxed text-muted-foreground">&ldquo;{testimonial.quote}&rdquo;</p>
                    <div className="mt-4 border-t border-border/40 pt-3">
                      <p className="text-sm font-semibold text-foreground">{testimonial.author}</p>
                      <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                      <p className="text-xs font-medium text-primary">{testimonial.hospital}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BlurFade delay={0.1}>
            <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-r from-primary to-primary/80 px-6 py-12 text-center shadow-xl shadow-primary/20 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
              <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
              <FloatingElement duration={5} distance={10} className="absolute -top-16 -right-16 sm:-top-20 sm:-right-20">
                <div className="h-48 w-48 sm:h-56 sm:w-56 rounded-full bg-white/10 blur-3xl" />
              </FloatingElement>
              <FloatingElement duration={6} distance={12} className="absolute -bottom-16 -left-16 sm:-bottom-20 sm:-left-20">
                <div className="h-48 w-48 sm:h-56 sm:w-56 rounded-full bg-white/10 blur-3xl" />
              </FloatingElement>
              <div className="relative">
                <h2 className="text-2xl font-bold tracking-tight text-primary-foreground sm:text-3xl lg:text-4xl">
                  {t("readyToTransform")}
                </h2>
                <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base lg:text-lg leading-relaxed text-primary-foreground/80">
                  {t("joinHospitals")}
                </p>
                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:mt-10">
                  <Link href="/login">
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button size="lg" className="h-11 gap-2 bg-white px-6 sm:px-8 text-primary shadow-lg hover:bg-white/95 hover:shadow-xl transition-all duration-300">
                        {t("requestDemo")}
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </motion.div>
                  </Link>
                  <Link href="/dashboard">
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button size="lg" variant="outline" className="h-11 gap-2 border-white/30 px-6 sm:px-8 text-primary-foreground hover:bg-white/10 hover:border-white/50 transition-all duration-300">
                        {t("exploreDashboard")}
                      </Button>
                    </motion.div>
                  </Link>
                </div>
              </div>
            </div>
          </BlurFade>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-muted/20 py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-purple-600 shadow-lg shadow-violet-600/20">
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
