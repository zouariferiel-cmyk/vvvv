"use client"

import type { ReactNode } from "react"
import { useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { DashboardSidebar } from "@/components/dashboard/sidebar"
import { DashboardHeader } from "@/components/dashboard/header"
import { useAuth } from "@/lib/auth-context"
import { useI18n } from "@/lib/i18n"
import { RegulatoryDuePopup } from "@/components/regulatory/RegulatoryDuePopup"

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth()
  const { language } = useI18n()
  const router = useRouter()
  const pathname = usePathname()

  const isRtl = language === 'ar'

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace("/login")
    }
  }, [isAuthenticated, isLoading, router])

  return (
    <div className="flex min-h-screen bg-background" dir={isRtl ? 'rtl' : 'ltr'}>
      <DashboardSidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <DashboardHeader />
        <AnimatePresence mode="wait">
          <motion.main
            key={pathname}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            className="flex-1 p-3 sm:p-4 lg:p-5 overflow-auto"
          >
            {children}
          </motion.main>
        </AnimatePresence>
      </div>
      <RegulatoryDuePopup />
    </div>
  )
}
