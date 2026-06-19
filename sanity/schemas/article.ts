import { defineArrayMember, defineField, defineType } from "sanity";

export const article = defineType({
  name: "article",
  title: "المقالات",
  type: "document",
  fields: [
    defineField({ name: "title", title: "العنوان", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "slug", title: "الرابط", type: "slug", options: { source: "title" }, validation: (Rule) => Rule.required() }),
    defineField({ name: "summary", title: "الملخص", type: "text", rows: 3, validation: (Rule) => Rule.required() }),
    defineField({ name: "body", title: "المحتوى", type: "portableBody" }),
    defineField({ name: "coverImage", title: "صورة الغلاف", type: "image", options: { hotspot: true } }),
    defineField({ name: "category", title: "التصنيف", type: "string" }),
    defineField({ name: "author", title: "الكاتب", type: "string" }),
    defineField({ name: "reviewer", title: "المراجع الطبي", type: "string" }),
    defineField({ name: "publishedAt", title: "تاريخ النشر", type: "datetime" }),
    defineField({ name: "lastReviewedAt", title: "آخر مراجعة", type: "date" }),
    defineField({
      name: "sources",
      title: "المصادر",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "title", title: "اسم المصدر", type: "string" }),
            defineField({ name: "url", title: "الرابط", type: "url" })
          ]
        })
      ]
    }),
    defineField({
      name: "relatedServices",
      title: "خدمات مرتبطة",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "service" }] })]
    }),
    defineField({
      name: "faq",
      title: "أسئلة داخل المقال",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "question", title: "السؤال", type: "string" }),
            defineField({ name: "answer", title: "الإجابة", type: "text", rows: 3 }),
            defineField({ name: "category", title: "التصنيف", type: "string" }),
            defineField({ name: "order", title: "الترتيب", type: "number" })
          ]
        })
      ]
    }),
    defineField({ name: "published", title: "منشور", type: "boolean", initialValue: true }),
    defineField({ name: "seo", title: "SEO", type: "seo" })
  ]
});
