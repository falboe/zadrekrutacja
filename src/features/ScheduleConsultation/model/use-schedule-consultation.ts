import { useMutation } from "@tanstack/react-query"
import { scheduleConsultationCommand } from "../api/schedule-consultation"

export function useScheduleConsultation() {
  return useMutation({
    mutationFn: scheduleConsultationCommand,
  })
}
