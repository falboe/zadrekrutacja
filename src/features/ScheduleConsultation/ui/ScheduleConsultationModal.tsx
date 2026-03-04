"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/shared/ui/dialog"
import { useState } from "react"
import { ScheduleConsultationForm } from "./ScheduleConsultationForm"

interface ScheduleConsultationModalProps {
  children: React.ReactNode
}

export function ScheduleConsultationModal({ children }: ScheduleConsultationModalProps) {
  const [isOpen, setIsOpen] = useState(false)

  const handleSuccess = () => {
    setIsOpen(false)
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-xl">Book a Call</DialogTitle>
        </DialogHeader>

        <ScheduleConsultationForm onSuccessCallback={handleSuccess} />
      </DialogContent>
    </Dialog>
  )
}
