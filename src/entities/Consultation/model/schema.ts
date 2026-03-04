import { useTranslations } from "next-intl"
import { z } from "zod"

export const scheduleConsultationSchema = (t: ReturnType<typeof useTranslations<"consultation">>) =>
  z.object({
    fullName: z.string().min(2, t("nameTooShort")).max(100),
    email: z.email(t("invalidEmail")),
    companyName: z.string().min(1, t("companyRequired")),
    phoneCode: z.string().optional(),
    phoneNumber: z.string().optional(),
    preferredDate: z.date().optional(),
    preferredTime: z.string().optional(),
    acceptPrivacy: z.literal(true, { error: t("acceptPolicy") }),
  })

export type ScheduleConsultationSchemaValues = z.infer<
  ReturnType<typeof scheduleConsultationSchema>
>
