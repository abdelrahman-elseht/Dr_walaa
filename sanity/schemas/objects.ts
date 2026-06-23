import { defineArrayMember, defineField, defineType } from "sanity";

export const seo = defineType({
  name: "seo",
  title: "إعدادات SEO",
  type: "object",
  description: "اترك الحقول فارغة عند الرغبة في استخدام العنوان والوصف الافتراضيين من الصفحة.",
  groups: [
    { name: "basic", title: "المعلومات الأساسية", default: true },
    { name: "images", title: "الصور" }
  ],
  fields: [
    defineField({
      name: "title",
      title: "عنوان SEO",
      type: "string",
      group: "basic",
      description: "يفضل أن يكون بين 35 و60 حرفاً. إذا ترك فارغاً يستخدم عنوان الصفحة.",
      validation: (Rule) => Rule.max(70).warning("العنوان طويل وقد يظهر مقطوعاً في نتائج البحث.")
    }),
    defineField({
      name: "description",
      title: "وصف SEO",
      type: "text",
      rows: 3,
      group: "basic",
      description: "وصف مختصر يظهر في نتائج البحث. يفضل ألا يزيد عن 160 حرفاً.",
      validation: (Rule) => Rule.max(170).warning("الوصف طويل وقد يظهر مقطوعاً في نتائج البحث.")
    }),
    defineField({
      name: "keywords",
      title: "كلمات مفتاحية",
      type: "array",
      group: "basic",
      description: "كلمات محلية أو تخصصية تساعد في تنظيم المحتوى. لا تكرر نفس الكلمة كثيراً.",
      of: [defineArrayMember({ type: "string" })]
    }),
    defineField({
      name: "ogImage",
      title: "صورة المشاركة",
      type: "image",
      group: "images",
      description: "صورة تظهر عند مشاركة الرابط. المقاس المقترح 1200x630 بكسل.",
      options: { hotspot: true }
    })
  ],
  preview: {
    select: { title: "title", description: "description" },
    prepare({ title, description }) {
      return {
        title: title || "إعدادات SEO",
        subtitle: description || "سيتم استخدام القيم الافتراضية عند ترك الحقول فارغة"
      };
    }
  }
});

export const portableBody = defineType({
  name: "portableBody",
  title: "محتوى منسق",
  type: "array",
  description:
    "استخدم النص المنسق للفقرات والعناوين فقط. لا تضف HTML أو أكواد أو بيانات مرضى خاصة.",
  of: [
    defineArrayMember({
      type: "block",
      styles: [
        { title: "فقرة", value: "normal" },
        { title: "عنوان فرعي", value: "h2" },
        { title: "عنوان صغير", value: "h3" }
      ],
      lists: [
        { title: "نقاط", value: "bullet" },
        { title: "أرقام", value: "number" }
      ],
      marks: {
        decorators: [
          { title: "عريض", value: "strong" },
          { title: "مائل", value: "em" }
        ],
        annotations: [
          {
            name: "link",
            title: "رابط",
            type: "object",
            fields: [defineField({ name: "href", title: "الرابط", type: "url" })]
          }
        ]
      }
    })
  ]
});
