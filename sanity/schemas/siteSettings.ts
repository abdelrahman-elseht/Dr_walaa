import { defineArrayMember, defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "إعدادات الموقع",
  type: "document",
  groups: [
    { name: "basic", title: "المعلومات الأساسية", default: true },
    { name: "images", title: "الصور" },
    { name: "seo", title: "تحسين محركات البحث" },
    { name: "advanced", title: "الإعدادات المتقدمة" }
  ],
  fields: [
    defineField({
      name: "siteName",
      title: "اسم الموقع",
      type: "string",
      group: "basic",
      description: "يظهر في عنوان المتصفح وبعض بيانات SEO.",
      validation: (Rule) => Rule.required().error("اسم الموقع مطلوب.")
    }),
    defineField({
      name: "defaultSeoTitle",
      title: "عنوان SEO الافتراضي",
      type: "string",
      group: "seo",
      description: "العنوان الاحتياطي للصفحات التي لا تملك عنوان SEO خاصاً.",
      validation: (Rule) =>
        Rule.required()
          .error("عنوان SEO الافتراضي مطلوب.")
          .max(70)
          .warning("العنوان طويل وقد يظهر مقطوعاً.")
    }),
    defineField({
      name: "defaultSeoDescription",
      title: "وصف SEO الافتراضي",
      type: "text",
      rows: 3,
      group: "seo",
      description: "وصف مختصر للعيادة يستخدم كاحتياطي في نتائج البحث والمشاركة.",
      validation: (Rule) =>
        Rule.required()
          .error("وصف SEO الافتراضي مطلوب.")
          .max(170)
          .warning("الوصف طويل وقد يظهر مقطوعاً.")
    }),
    defineField({
      name: "keywords",
      title: "كلمات مفتاحية",
      type: "array",
      group: "seo",
      description: "كلمات محلية وتخصصية مثل المدينة والتخصص والخدمات الرئيسية.",
      of: [defineArrayMember({ type: "string" })]
    }),
    defineField({
      name: "ogImage",
      title: "صورة المشاركة الافتراضية",
      type: "image",
      group: "images",
      description: "تظهر عند مشاركة الموقع على الشبكات الاجتماعية. المقاس المقترح 1200x630.",
      options: { hotspot: true }
    }),
    defineField({
      name: "logo",
      title: "الشعار",
      type: "image",
      group: "images",
      description: "اختياري. استخدم شعاراً واضحاً بخلفية شفافة إن توفر.",
      options: { hotspot: true }
    }),
    defineField({
      name: "primaryColor",
      title: "اللون الأساسي",
      type: "string",
      group: "advanced",
      description: "لون العلامة الأساسي بصيغة HEX مثل #078a63."
    }),
    defineField({
      name: "secondaryColor",
      title: "اللون الثانوي",
      type: "string",
      group: "advanced",
      description: "لون مساعد بصيغة HEX مثل #0b1f3a."
    }),
    defineField({
      name: "fontFamily",
      title: "الخط",
      type: "string",
      group: "advanced",
      description: "اختر من الخطوط العربية المعتمدة في القالب.",
      options: {
        list: [
          { title: "Readex Pro", value: "Readex Pro" },
          { title: "Cairo", value: "Cairo" },
          { title: "Tajawal", value: "Tajawal" },
          { title: "IBM Plex Sans Arabic", value: "IBM Plex Sans Arabic" },
          { title: "Noto Sans Arabic", value: "Noto Sans Arabic" }
        ]
      }
    }),
    defineField({
      name: "socialLinks",
      title: "روابط التواصل",
      type: "array",
      group: "advanced",
      description:
        "روابط عامة فقط مثل صفحة فيسبوك أو ملف Google Business. لا تضف روابط خاصة أو أسرار.",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "label",
              title: "الاسم",
              type: "string",
              validation: (Rule) => Rule.required().error("اسم الرابط مطلوب.")
            }),
            defineField({
              name: "url",
              title: "الرابط",
              type: "url",
              validation: (Rule) => Rule.required().error("الرابط مطلوب.")
            })
          ],
          preview: {
            select: { title: "label", subtitle: "url" }
          }
        })
      ]
    }),
    defineField({
      name: "googleAnalyticsId",
      title: "Google Analytics ID اختياري",
      type: "string",
      group: "advanced",
      description: "معرف القياس العام فقط مثل G-XXXXXXXXXX. لا تضع مفاتيح سرية هنا."
    })
  ],
  preview: {
    select: { title: "siteName", subtitle: "defaultSeoTitle", media: "logo" },
    prepare({ title, subtitle, media }) {
      return {
        title: title || "إعدادات الموقع",
        subtitle: subtitle || "وثيقة واحدة فقط لإعدادات الموقع",
        media
      };
    }
  }
});
