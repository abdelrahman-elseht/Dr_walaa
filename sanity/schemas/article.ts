import { defineArrayMember, defineField, defineType } from "sanity";

export const article = defineType({
  name: "article",
  title: "المقالات",
  type: "document",
  groups: [
    { name: "basic", title: "المعلومات الأساسية", default: true },
    { name: "images", title: "الصور" },
    { name: "visibility", title: "الظهور في الموقع" },
    { name: "seo", title: "تحسين محركات البحث" },
    { name: "advanced", title: "الإعدادات المتقدمة" }
  ],
  fields: [
    defineField({
      name: "title",
      title: "العنوان",
      type: "string",
      group: "basic",
      validation: (Rule) => Rule.required().error("عنوان المقال مطلوب.")
    }),
    defineField({
      name: "slug",
      title: "الرابط",
      type: "slug",
      group: "basic",
      description: "استخدم رابطاً لاتينياً قصيراً ومفهوماً.",
      options: { source: "title" },
      validation: (Rule) => Rule.required().error("رابط المقال مطلوب قبل النشر.")
    }),
    defineField({
      name: "summary",
      title: "الملخص",
      type: "text",
      rows: 3,
      group: "basic",
      description: "ملخص تثقيفي قصير. لا تقدم تشخيصاً أو خطة علاج لحالة فردية.",
      validation: (Rule) =>
        Rule.required()
          .error("ملخص المقال مطلوب.")
          .max(240)
          .warning("الملخص طويل وقد يؤثر على شكل الصفحة.")
    }),
    defineField({ name: "body", title: "المحتوى", type: "portableBody", group: "basic" }),
    defineField({
      name: "coverImage",
      title: "صورة الغلاف",
      type: "image",
      group: "images",
      description: "صورة عامة أو تعليمية مناسبة للمقال. لا تستخدم صور مرضى أو مستندات طبية خاصة.",
      options: { hotspot: true }
    }),
    defineField({ name: "category", title: "التصنيف", type: "string", group: "basic" }),
    defineField({ name: "author", title: "الكاتب", type: "string", group: "advanced" }),
    defineField({ name: "reviewer", title: "المراجع الطبي", type: "string", group: "advanced" }),
    defineField({
      name: "publishedAt",
      title: "تاريخ النشر",
      type: "datetime",
      group: "visibility"
    }),
    defineField({
      name: "lastReviewedAt",
      title: "آخر مراجعة",
      type: "date",
      group: "advanced",
      description: "يساعد الزوار ومحركات البحث على معرفة حداثة المعلومة الطبية."
    }),
    defineField({
      name: "sources",
      title: "المصادر",
      type: "array",
      group: "advanced",
      description: "أضف مصادر عامة موثوقة للمعلومة الطبية عند توفرها.",
      validation: (Rule) => Rule.min(1).warning("يفضل إضافة مصدر واحد على الأقل للمقالات الطبية."),
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "title",
              title: "اسم المصدر",
              type: "string",
              validation: (Rule) => Rule.required().error("اسم المصدر مطلوب.")
            }),
            defineField({
              name: "url",
              title: "الرابط",
              type: "url",
              validation: (Rule) => Rule.required().error("رابط المصدر مطلوب.")
            })
          ],
          preview: {
            select: { title: "title", subtitle: "url" }
          }
        })
      ]
    }),
    defineField({
      name: "relatedServices",
      title: "خدمات مرتبطة",
      type: "array",
      group: "advanced",
      of: [defineArrayMember({ type: "reference", to: [{ type: "service" }] })]
    }),
    defineField({
      name: "faq",
      title: "أسئلة داخل المقال",
      type: "array",
      group: "advanced",
      of: [
        defineArrayMember({
          type: "object",
          preview: {
            select: { title: "question", subtitle: "category" }
          },
          fields: [
            defineField({
              name: "question",
              title: "السؤال",
              type: "string",
              validation: (Rule) => Rule.required().error("السؤال مطلوب.")
            }),
            defineField({
              name: "answer",
              title: "الإجابة",
              type: "text",
              rows: 3,
              validation: (Rule) => Rule.required().error("الإجابة مطلوبة.")
            }),
            defineField({ name: "category", title: "التصنيف", type: "string" }),
            defineField({ name: "order", title: "الترتيب", type: "number" })
          ]
        })
      ]
    }),
    defineField({
      name: "order",
      title: "الترتيب",
      type: "number",
      group: "visibility",
      initialValue: 100,
      description: "الأرقام الأصغر تظهر أولاً عند تساوي تاريخ النشر."
    }),
    defineField({
      name: "published",
      title: "منشور",
      type: "boolean",
      group: "visibility",
      initialValue: true,
      description: "أوقف النشر لإخفاء المقال دون حذفه."
    }),
    defineField({ name: "seo", title: "SEO", type: "seo", group: "seo" })
  ],
  preview: {
    select: { title: "title", category: "category", published: "published", media: "coverImage" },
    prepare({ title, category, published, media }) {
      return {
        title: title || "مقال بدون عنوان",
        subtitle: `${published === false ? "غير منشور" : "منشور"}${category ? ` - ${category}` : ""}`,
        media
      };
    }
  }
});
