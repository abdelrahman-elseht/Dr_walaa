import { defineField, defineType } from "sanity";

export const certificate = defineType({
  name: "certificate",
  title: "الشهادات",
  type: "document",
  groups: [
    { name: "basic", title: "المعلومات الأساسية", default: true },
    { name: "images", title: "الصور" },
    { name: "visibility", title: "الظهور في الموقع" }
  ],
  fields: [
    defineField({
      name: "title",
      title: "العنوان",
      type: "string",
      group: "basic",
      validation: (Rule) => Rule.required().error("عنوان الشهادة مطلوب.")
    }),
    defineField({
      name: "issuingOrganization",
      title: "جهة الإصدار",
      type: "string",
      group: "basic"
    }),
    defineField({ name: "issueDate", title: "تاريخ الإصدار", type: "date", group: "basic" }),
    defineField({
      name: "issueYear",
      title: "سنة الإصدار",
      type: "string",
      group: "basic",
      description: "استخدم السنة فقط عند عدم توفر تاريخ كامل.",
      validation: (Rule) => Rule.regex(/^\d{4}$/).warning("يفضل إدخال سنة من 4 أرقام مثل 2026.")
    }),
    defineField({ name: "category", title: "التصنيف", type: "string", group: "basic" }),
    defineField({
      name: "image",
      title: "صورة الشهادة",
      type: "image",
      group: "images",
      description:
        "يفضل رفع صورة واضحة للشهادة لاستخدامها في المعرض. لا ترفع مستندات تحتوي بيانات مرضى.",
      options: { hotspot: true }
    }),
    defineField({
      name: "pdf",
      title: "ملف PDF اختياري",
      type: "file",
      group: "images",
      description: "اختياري للنسخة الأصلية من الشهادة. استخدم ملفات عامة فقط."
    }),
    defineField({
      name: "altText",
      title: "وصف الصورة",
      type: "string",
      group: "images",
      description: "وصف قصير للصورة يساعد قارئات الشاشة ومحركات البحث.",
      validation: (Rule) => Rule.required().error("وصف الصورة مطلوب.")
    }),
    defineField({
      name: "featured",
      title: "تظهر في الرئيسية",
      type: "boolean",
      group: "visibility",
      initialValue: false
    }),
    defineField({
      name: "order",
      title: "الترتيب",
      type: "number",
      group: "visibility",
      initialValue: 100,
      description: "الأرقام الأصغر تظهر أولاً."
    }),
    defineField({
      name: "published",
      title: "منشورة",
      type: "boolean",
      group: "visibility",
      initialValue: true,
      description: "أوقف النشر لإخفاء الشهادة من الموقع دون حذفها."
    })
  ],
  preview: {
    select: {
      title: "title",
      organization: "issuingOrganization",
      year: "issueYear",
      published: "published",
      media: "image"
    },
    prepare({ title, organization, year, published, media }) {
      return {
        title: title || "شهادة بدون عنوان",
        subtitle: [published === false ? "غير منشورة" : "منشورة", organization, year]
          .filter(Boolean)
          .join(" - "),
        media
      };
    }
  }
});
