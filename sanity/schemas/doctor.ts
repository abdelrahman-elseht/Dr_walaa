import { defineArrayMember, defineField, defineType } from "sanity";

export const doctor = defineType({
  name: "doctor",
  title: "بيانات الطبيب",
  type: "document",
  fields: [
    defineField({ name: "name", title: "الاسم", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "title", title: "اللقب/التخصص", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "shortBio", title: "نبذة قصيرة", type: "text", rows: 3, validation: (Rule) => Rule.required() }),
    defineField({ name: "longBio", title: "نبذة طويلة", type: "text", rows: 6 }),
    defineField({ name: "experienceYears", title: "سنوات الخبرة", type: "number" }),
    defineField({ name: "degree", title: "الدرجة العلمية", type: "string" }),
    defineField({ name: "credentials", title: "الاعتمادات", type: "array", of: [defineArrayMember({ type: "string" })] }),
    defineField({ name: "photo", title: "صورة الطبيب", type: "image", options: { hotspot: true } }),
    defineField({ name: "heroImage", title: "صورة الهيرو", type: "image", options: { hotspot: true } }),
    defineField({ name: "specialtyKeywords", title: "كلمات التخصص", type: "array", of: [defineArrayMember({ type: "string" })] }),
    defineField({ name: "seo", title: "SEO", type: "seo" })
  ]
});
