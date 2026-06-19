import { defineField, defineType } from "sanity";

export const testimonial = defineType({
  name: "testimonial",
  title: "آراء المرضى",
  type: "document",
  fields: [
    defineField({ name: "displayName", title: "الاسم المعروض", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "text", title: "نص التقييم", type: "text", rows: 4, validation: (Rule) => Rule.required() }),
    defineField({ name: "rating", title: "التقييم", type: "number", validation: (Rule) => Rule.min(1).max(5) }),
    defineField({ name: "source", title: "المصدر", type: "string", options: { list: ["manual", "google", "facebook", "whatsapp"] }, initialValue: "manual" }),
    defineField({ name: "sourceUrl", title: "رابط المصدر اختياري", type: "url" }),
    defineField({ name: "featured", title: "مميز", type: "boolean", initialValue: false }),
    defineField({ name: "order", title: "الترتيب", type: "number", initialValue: 100 }),
    defineField({ name: "published", title: "منشور", type: "boolean", initialValue: true })
  ]
});
