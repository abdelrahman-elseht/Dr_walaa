import { defineField, defineType } from "sanity";

export const faq = defineType({
  name: "faq",
  title: "الأسئلة الشائعة",
  type: "document",
  groups: [
    { name: "basic", title: "المعلومات الأساسية", default: true },
    { name: "visibility", title: "الظهور في الموقع" }
  ],
  fields: [
    defineField({
      name: "question",
      title: "السؤال",
      type: "string",
      group: "basic",
      validation: (Rule) => Rule.required().error("السؤال مطلوب.")
    }),
    defineField({
      name: "answer",
      title: "الإجابة",
      type: "text",
      rows: 4,
      group: "basic",
      description: "إجابة عامة ومبسطة. لا تضف تشخيصاً فردياً أو تعليمات علاجية لحالة بعينها.",
      validation: (Rule) => Rule.required().error("الإجابة مطلوبة.")
    }),
    defineField({ name: "category", title: "التصنيف", type: "string", group: "basic" }),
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
      description: "أوقف النشر لإخفاء السؤال دون حذفه."
    })
  ],
  preview: {
    select: { title: "question", subtitle: "category", published: "published" },
    prepare({ title, subtitle, published }) {
      return {
        title: title || "سؤال بدون عنوان",
        subtitle: `${published === false ? "غير منشور" : "منشور"}${subtitle ? ` - ${subtitle}` : ""}`
      };
    }
  }
});
