import { ScheduleConsultationModal } from "@/features/ScheduleConsultation"
import { Button } from "@/shared/ui/button"
import { setRequestLocale } from "next-intl/server"

export default async function LocaleHomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <div>
      <ScheduleConsultationModal>
        <Button>Open Modal</Button>
      </ScheduleConsultationModal>
    </div>
  )
}
