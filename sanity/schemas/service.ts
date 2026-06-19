import { defineField, defineType } from "sanity";

export const service = defineType({
  name: "service",
  title: "الخدمات",
  type: "document",
  fields: [
    defineField({ name: "title", title: "اسم الخدمة", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "slug", title: "الرابط", type: "slug", options: { source: "title" }, validation: (Rule) => Rule.required() }),
    defineField({ name: "summary", title: "ملخص", type: "text", rows: 3, validation: (Rule) => Rule.required() }),
    defineField({ name: "body", title: "التفاصيل", type: "portableBody" }),
    defineField({ name: "iconKey", title: "رمز الأيقونة", type: "string" }),
    defineField({ name: "category", title: "التصنيف", type: "string" }),
    defineField({ name: "priceMode", title: "نمط السعر", type: "string", options: { list: ["hidden", "exact", "from", "range"] }, initialValue: "hidden" }),
    defineField({ name: "price", title: "السعر", type: "number" }),
    defineField({ name: "priceFrom", title: "السعر من", type: "number" }),
    defineField({ name: "priceTo", title: "السعر إلى", type: "number" }),
    defineField({ name: "currency", title: "العملة", type: "string", initialValue: "EGP" }),
    defineField({ name: "priceNote", title: "ملاحظة السعر", type: "string" }),
    defineField({ name: "showPrice", title: "إظهار السعر", type: "boolean", initialValue: false }),
    defineField({ name: "featured", title: "مميز", type: "boolean", initialValue: false }),
    defineField({ name: "order", title: "الترتيب", type: "number", initialValue: 100 }),
    defineField({ name: "published", title: "منشور", type: "boolean", initialValue: true }),
    defineField({ name: "seo", title: "SEO", type: "seo" })
  ]
});
