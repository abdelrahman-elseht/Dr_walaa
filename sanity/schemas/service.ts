import { defineField, defineType } from "sanity";

export const service = defineType({
  name: "service",
  title: "الخدمات",
  type: "document",
  groups: [
    { name: "basic", title: "المعلومات الأساسية", default: true },
    { name: "visibility", title: "الظهور في الموقع" },
    { name: "seo", title: "تحسين محركات البحث" },
    { name: "advanced", title: "الإعدادات المتقدمة" }
  ],
  fields: [
    defineField({
      name: "title",
      title: "اسم الخدمة",
      type: "string",
      group: "basic",
      validation: (Rule) => Rule.required().error("اسم الخدمة مطلوب.")
    }),
    defineField({
      name: "slug",
      title: "الرابط",
      type: "slug",
      group: "basic",
      description: "استخدم رابطاً لاتينياً قصيراً ومفهوماً، مثل spirometry.",
      options: { source: "title" },
      validation: (Rule) => Rule.required().error("رابط الخدمة مطلوب قبل النشر.")
    }),
    defineField({
      name: "summary",
      title: "ملخص",
      type: "text",
      rows: 3,
      group: "basic",
      description: "ملخص يظهر في كروت الخدمات. لا تضف وعوداً علاجية قطعية.",
      validation: (Rule) =>
        Rule.required()
          .error("ملخص الخدمة مطلوب.")
          .max(220)
          .warning("الملخص طويل وقد يؤثر على شكل الكارت.")
    }),
    defineField({ name: "body", title: "التفاصيل", type: "portableBody", group: "basic" }),
    defineField({
      name: "iconKey",
      title: "رمز الأيقونة",
      type: "string",
      group: "advanced",
      description: "مفتاح أيقونة معتمد في كود الموقع، مثل lungs أو activity."
    }),
    defineField({ name: "category", title: "التصنيف", type: "string", group: "basic" }),
    defineField({
      name: "priceMode",
      title: "نمط السعر",
      type: "string",
      group: "visibility",
      initialValue: "hidden",
      description: "اختر طريقة عرض السعر. استخدم مخفي إذا كانت الأسعار تتغير حسب الحالة.",
      options: {
        list: [
          { title: "إخفاء السعر", value: "hidden" },
          { title: "سعر محدد", value: "exact" },
          { title: "يبدأ من", value: "from" },
          { title: "نطاق سعري", value: "range" }
        ],
        layout: "radio"
      }
    }),
    defineField({
      name: "price",
      title: "السعر",
      type: "number",
      group: "visibility",
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const parent = context.parent as { priceMode?: string };
          if (parent?.priceMode === "exact" && typeof value !== "number")
            return "أدخل السعر عند اختيار سعر محدد.";
          if (typeof value === "number" && value < 0) return "السعر لا يمكن أن يكون أقل من صفر.";
          return true;
        })
    }),
    defineField({
      name: "priceFrom",
      title: "السعر من",
      type: "number",
      group: "visibility",
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const parent = context.parent as { priceMode?: string; priceTo?: number };
          if (["from", "range"].includes(parent?.priceMode || "") && typeof value !== "number")
            return "أدخل السعر الابتدائي.";
          if (typeof value === "number" && value < 0) return "السعر لا يمكن أن يكون أقل من صفر.";
          if (
            parent?.priceMode === "range" &&
            typeof value === "number" &&
            typeof parent.priceTo === "number" &&
            value > parent.priceTo
          ) {
            return "السعر الابتدائي يجب أن يكون أقل من السعر النهائي.";
          }
          return true;
        })
    }),
    defineField({
      name: "priceTo",
      title: "السعر إلى",
      type: "number",
      group: "visibility",
      validation: (Rule) =>
        Rule.custom((value, context) => {
          const parent = context.parent as { priceMode?: string; priceFrom?: number };
          if (parent?.priceMode === "range" && typeof value !== "number")
            return "أدخل السعر النهائي عند اختيار نطاق سعري.";
          if (typeof value === "number" && value < 0) return "السعر لا يمكن أن يكون أقل من صفر.";
          if (
            parent?.priceMode === "range" &&
            typeof value === "number" &&
            typeof parent.priceFrom === "number" &&
            value < parent.priceFrom
          ) {
            return "السعر النهائي يجب أن يكون أكبر من السعر الابتدائي.";
          }
          return true;
        })
    }),
    defineField({
      name: "currency",
      title: "العملة",
      type: "string",
      group: "visibility",
      initialValue: "EGP"
    }),
    defineField({
      name: "priceNote",
      title: "ملاحظة السعر",
      type: "string",
      group: "visibility",
      description: "مثال: السعر إرشادي وقد يختلف حسب تقييم الطبيب."
    }),
    defineField({
      name: "showPrice",
      title: "إظهار السعر",
      type: "boolean",
      group: "visibility",
      initialValue: false,
      description: "فعّلها فقط عند مراجعة السعر وتأكيد مناسبته للنشر."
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
      description: "أوقف النشر لإخفاء الخدمة من الموقع دون حذفها."
    }),
    defineField({ name: "seo", title: "SEO", type: "seo", group: "seo" })
  ],
  preview: {
    select: { title: "title", subtitle: "category", published: "published" },
    prepare({ title, subtitle, published }) {
      return {
        title: title || "خدمة بدون عنوان",
        subtitle: `${published === false ? "غير منشور" : "منشور"}${subtitle ? ` - ${subtitle}` : ""}`
      };
    }
  }
});
