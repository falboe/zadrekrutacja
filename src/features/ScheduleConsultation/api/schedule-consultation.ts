import { ScheduleConsultationSchemaValues } from "@/entities/Consultation"

export async function scheduleConsultationCommand(payload: ScheduleConsultationSchemaValues) {
  const response = await fetch("/api/consultation/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    throw new Error("Network response was not ok")
  }

  return response.json()
}
