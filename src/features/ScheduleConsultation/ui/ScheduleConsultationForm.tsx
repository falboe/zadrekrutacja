"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

import {
  scheduleConsultationSchema,
  ScheduleConsultationSchemaValues,
} from "@/entities/Consultation"
import { useTranslations } from "next-intl"
import { useScheduleConsultation } from "../model/use-schedule-consultation"

interface ScheduleConsultationFormProps {
  onSuccessCallback?: () => void
}

export function ScheduleConsultationForm({ onSuccessCallback }: ScheduleConsultationFormProps) {
  const t = useTranslations("consultation")
  const { mutate, isPending, isSuccess } = useScheduleConsultation()

  const form = useForm<ScheduleConsultationSchemaValues>({
    resolver: zodResolver(scheduleConsultationSchema(t)),
    defaultValues: {
      fullName: "",
      email: "",
      companyName: "",
      phoneCode: "+49",
      phoneNumber: "",
      acceptPrivacy: undefined,
    },
  })

  const onSubmit = (data: ScheduleConsultationSchemaValues) => {
    mutate(data, {
      onSuccess: () => {
        if (onSuccessCallback) {
          setTimeout(onSuccessCallback, 2000)
        }
      },
    })
  }

  if (isSuccess) {
    return <></>
  }

  return <></>
}
