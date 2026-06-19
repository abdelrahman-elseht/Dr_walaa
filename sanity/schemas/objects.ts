import { defineArrayMember, defineField, defineType } from "sanity";

export const seo = defineType({
  name: "seo",
  title: "إعدادات SEO",
  type: "object",
  fields: [
    defineField({ name: "title", title: "عنوان SEO", type: "string" }),
    defineField({ name: "description", title: "وصف SEO", type: "text", rows: 3 }),
    defineField({ name: "keywords", title: "كلمات مفتاحية", type: "array", of: [defineArrayMember({ type: "string" })] }),
    defineField({ name: "ogImage", title: "صورة المشاركة", type: "image", options: { hotspot: true } })
  ]
});

export const portableBody = defineType({
  name: "portableBody",
  title: "محتوى منسق",
  type: "array",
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
