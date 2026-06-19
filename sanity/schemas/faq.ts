import { defineField, defineType } from "sanity";

export const faq = defineType({
  name: "faq",
  title: "الأسئلة الشائعة",
  type: "document",
  fields: [
    defineField({ name: "question", title: "السؤال", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "answer", title: "الإجابة", type: "text", rows: 4, validation: (Rule) => Rule.required() }),
    defineField({ name: "category", title: "التصنيف", type: "string" }),
    defineField({ name: "order", title: "الترتيب", type: "number", initialValue: 100 }),
    defineField({ name: "published", title: "منشور", type: "boolean", initialValue: true })
  ]
});
