import { defineField, defineType } from "sanity";

export const certificate = defineType({
  name: "certificate",
  title: "الشهادات",
  type: "document",
  fields: [
    defineField({ name: "title", title: "العنوان", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "issuingOrganization", title: "جهة الإصدار", type: "string" }),
    defineField({ name: "issueDate", title: "تاريخ الإصدار", type: "date" }),
    defineField({ name: "issueYear", title: "سنة الإصدار", type: "string" }),
    defineField({ name: "category", title: "التصنيف", type: "string" }),
    defineField({ name: "image", title: "صورة الشهادة", type: "image", options: { hotspot: true }, validation: (Rule) => Rule.required() }),
    defineField({ name: "pdf", title: "ملف PDF اختياري", type: "file" }),
    defineField({ name: "altText", title: "وصف الصورة", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "featured", title: "تظهر في الرئيسية", type: "boolean", initialValue: false }),
    defineField({ name: "order", title: "الترتيب", type: "number", initialValue: 100 }),
    defineField({ name: "published", title: "منشورة", type: "boolean", initialValue: true })
  ]
});
