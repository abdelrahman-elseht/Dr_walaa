import { defineField, defineType } from "sanity";

export const testimonial = defineType({
  name: "testimonial",
  title: "آراء المرضى",
  type: "document",
  groups: [
    { name: "basic", title: "المعلومات الأساسية", default: true },
    { name: "visibility", title: "الظهور في الموقع" },
    { name: "advanced", title: "الإعدادات المتقدمة" }
  ],
  fields: [
    defineField({
      name: "displayName",
      title: "الاسم المعروض",
      type: "string",
      group: "basic",
      description: "استخدم اسماً عاماً أو أول حرف حفاظاً على الخصوصية.",
      validation: (Rule) => Rule.required().error("الاسم المعروض مطلوب.")
    }),
    defineField({
      name: "text",
      title: "نص التقييم",
      type: "text",
      rows: 4,
      group: "basic",
      description: "لا تضف تشخيصاً، تاريخاً مرضياً، نتائج تحاليل، أو أي تفاصيل خاصة بالمريض.",
      validation: (Rule) =>
        Rule.required()
          .error("نص التقييم مطلوب.")
          .max(450)
          .warning("التقييم طويل وقد يؤثر على شكل الصفحة.")
    }),
    defineField({
      name: "rating",
      title: "التقييم",
      type: "number",
      group: "basic",
      validation: (Rule) => Rule.min(1).max(5).warning("التقييم يجب أن يكون بين 1 و5.")
    }),
    defineField({
      name: "source",
      title: "المصدر",
      type: "string",
      group: "advanced",
      initialValue: "manual",
      options: {
        list: [
          { title: "إدخال يدوي", value: "manual" },
          { title: "Google", value: "google" },
          { title: "Facebook", value: "facebook" },
          { title: "WhatsApp", value: "whatsapp" }
        ],
        layout: "radio"
      }
    }),
    defineField({
      name: "sourceUrl",
      title: "رابط المصدر اختياري",
      type: "url",
      group: "advanced"
    }),
    defineField({
      name: "featured",
      title: "مميز في الرئيسية",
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
      title: "منشور",
      type: "boolean",
      group: "visibility",
      initialValue: true,
      description: "أوقف النشر لإخفاء التقييم دون حذفه."
    })
  ],
  preview: {
    select: { title: "displayName", rating: "rating", source: "source", published: "published" },
    prepare({ title, rating, source, published }) {
      return {
        title: title || "تقييم بدون اسم",
        subtitle: [
          published === false ? "غير منشور" : "منشور",
          rating ? `${rating}/5` : null,
          source
        ]
          .filter(Boolean)
          .join(" - ")
      };
    }
  }
});
