import { defineArrayMember, defineField, defineType } from "sanity";

export const clinicSettings = defineType({
  name: "clinicSettings",
  title: "بيانات العيادة",
  type: "document",
  fields: [
    defineField({ name: "clinicName", title: "اسم العيادة", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "phone", title: "هاتف أرضي", type: "string" }),
    defineField({ name: "phoneHref", title: "رابط الهاتف الدولي", type: "string" }),
    defineField({ name: "mobile", title: "الموبايل", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "mobileHref", title: "رابط الموبايل الدولي", type: "string" }),
    defineField({ name: "whatsapp", title: "واتساب", type: "string" }),
    defineField({ name: "whatsappUrl", title: "رابط واتساب", type: "url" }),
    defineField({ name: "email", title: "البريد الإلكتروني", type: "email" }),
    defineField({ name: "addressLines", title: "العنوان", type: "array", of: [defineArrayMember({ type: "string" })] }),
    defineField({ name: "city", title: "المدينة", type: "string" }),
    defineField({ name: "governorate", title: "المحافظة", type: "string" }),
    defineField({ name: "country", title: "الدولة", type: "string" }),
    defineField({ name: "googleMapsUrl", title: "رابط خرائط جوجل", type: "url" }),
    defineField({ name: "latitude", title: "خط العرض", type: "number" }),
    defineField({ name: "longitude", title: "خط الطول", type: "number" }),
    defineField({
      name: "openingHours",
      title: "مواعيد العمل",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "days", title: "الأيام", type: "string" }),
            defineField({ name: "time", title: "الوقت", type: "string" }),
            defineField({ name: "status", title: "الحالة", type: "string", options: { list: ["open", "closed"] } })
          ]
        })
      ]
    }),
    defineField({ name: "emergencyDisclaimer", title: "تنبيه الطوارئ", type: "text", rows: 3 }),
    defineField({ name: "priceDisclaimer", title: "تنبيه الأسعار", type: "text", rows: 3 })
  ]
});
