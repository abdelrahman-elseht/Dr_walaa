import { defineArrayMember, defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "إعدادات الموقع",
  type: "document",
  fields: [
    defineField({ name: "siteName", title: "اسم الموقع", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "defaultSeoTitle", title: "عنوان SEO الافتراضي", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "defaultSeoDescription", title: "وصف SEO الافتراضي", type: "text", rows: 3, validation: (Rule) => Rule.required() }),
    defineField({ name: "keywords", title: "كلمات مفتاحية", type: "array", of: [defineArrayMember({ type: "string" })] }),
    defineField({ name: "ogImage", title: "صورة المشاركة الافتراضية", type: "image", options: { hotspot: true } }),
    defineField({ name: "logo", title: "الشعار", type: "image", options: { hotspot: true } }),
    defineField({ name: "primaryColor", title: "اللون الأساسي", type: "string" }),
    defineField({ name: "secondaryColor", title: "اللون الثانوي", type: "string" }),
    defineField({
      name: "fontFamily",
      title: "الخط",
      type: "string",
      options: {
        list: ["Readex Pro", "Cairo", "Tajawal", "IBM Plex Sans Arabic", "Noto Sans Arabic"]
      }
    }),
    defineField({
      name: "socialLinks",
      title: "روابط التواصل",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "label", title: "الاسم", type: "string" }),
            defineField({ name: "url", title: "الرابط", type: "url" })
          ]
        })
      ]
    }),
    defineField({ name: "googleAnalyticsId", title: "Google Analytics ID اختياري", type: "string" })
  ]
});
