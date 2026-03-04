import { mockT } from "@/shared/i18n/mock"
import type { CollectionConfig } from "payload"
import { scheduleConsultationSchema } from "../model/schema"

export const Consultation: CollectionConfig = {
  slug: "consultation",
  labels: {
    singular: { en: "Booked Call", pl: "Umówiona rozmowa" },
    plural: { en: "Booked Calls", pl: "Umówione rozmowy" },
  },
  admin: {
    useAsTitle: "fullName",
    defaultColumns: ["fullName", "companyName", "createdAt"],
  },
  access: {
    create: ({ req: { user } }) => Boolean(user),
    read: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => Boolean(user),
  },
  endpoints: [
    {
      path: "/submit",
      method: "post",
      handler: async (req) => {
        try {
          if (typeof req.json !== "function") {
            return Response.json({ error: "Invalid request object" }, { status: 400 })
          }
          const body = await req.json()

          if (body.preferredDate && typeof body.preferredDate === "string") {
            body.preferredDate = new Date(body.preferredDate)
          }

          const schema = scheduleConsultationSchema(mockT as any)

          const parsedData = schema.parse(body)

          await req.payload.create({
            collection: "consultation",
            data: {
              fullName: parsedData.fullName,
              email: parsedData.email,
              companyName: parsedData.companyName,
              phoneCode: parsedData.phoneCode,
              phoneNumber: parsedData.phoneNumber,
              preferredDate: parsedData.preferredDate
                ? new Date(parsedData.preferredDate).toISOString()
                : null,
              preferredTime: parsedData.preferredTime,
            },
          })

          return Response.json({ success: true, message: "Call booked successfully" })
        } catch (error) {
          console.error("Book Call Error:", error)
          return Response.json({ error: "Failed to process request" }, { status: 400 })
        }
      },
    },
  ],
  fields: [
    {
      name: "fullName",
      type: "text",
      required: true,
      label: { en: "Full Name", pl: "Imię i nazwisko" },
    },
    {
      name: "email",
      type: "email",
      required: true,
      label: { en: "E-mail Address", pl: "Adres e-mail" },
    },
    {
      name: "companyName",
      type: "text",
      required: true,
      label: { en: "Company Name", pl: "Nazwa firmy" },
    },
    {
      type: "row",
      fields: [
        {
          name: "phoneCode",
          type: "text",
          label: { en: "Country Code", pl: "Numer kierunkowy" },
          admin: { width: "20%" },
        },
        {
          name: "phoneNumber",
          type: "text",
          label: { en: "Phone Number", pl: "Numer telefonu" },
          admin: { width: "80%" },
        },
      ],
    },
    {
      type: "row",
      fields: [
        {
          name: "preferredDate",
          type: "date",
          label: { en: "Preferred Date", pl: "Preferowana data" },
          admin: { date: { pickerAppearance: "dayOnly" }, width: "50%" },
        },
        {
          name: "preferredTime",
          type: "text",
          label: { en: "Preferred Time", pl: "Preferowana godzina" },
          admin: { width: "50%" },
        },
      ],
    },
  ],
  timestamps: true,
}
