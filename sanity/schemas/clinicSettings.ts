import { defineArrayMember, defineField, defineType } from "sanity";

export const clinicSettings = defineType({
  name: "clinicSettings",
  title: "بيانات العيادة",
  type: "document",
  groups: [
    { name: "basic", title: "المعلومات الأساسية", default: true },
    { name: "contact", title: "بيانات التواصل" },
    { name: "advanced", title: "الإعدادات المتقدمة" }
  ],
  fields: [
    defineField({
      name: "clinicName",
      title: "اسم العيادة",
      type: "string",
      group: "basic",
      validation: (Rule) => Rule.required().error("اسم العيادة مطلوب.")
    }),
    defineField({
      name: "phone",
      title: "هاتف أرضي",
      type: "string",
      group: "contact",
      description: "الرقم كما يظهر للزوار."
    }),
    defineField({
      name: "phoneHref",
      title: "رابط الهاتف الدولي",
      type: "string",
      group: "contact",
      description: "صيغة الاتصال للزر مثل +20402217071."
    }),
    defineField({
      name: "mobile",
      title: "الموبايل",
      type: "string",
      group: "contact",
      description: "الرقم كما يظهر للزوار.",
      validation: (Rule) => Rule.required().error("رقم الموبايل مطلوب.")
    }),
    defineField({
      name: "mobileHref",
      title: "رابط الموبايل الدولي",
      type: "string",
      group: "contact",
      description: "صيغة الاتصال للزر مثل +201113152400."
    }),
    defineField({
      name: "whatsapp",
      title: "واتساب",
      type: "string",
      group: "contact",
      description: "الرقم كما يظهر للزوار."
    }),
    defineField({
      name: "whatsappUrl",
      title: "رابط واتساب",
      type: "url",
      group: "contact",
      description: "رابط عام بصيغة https://wa.me/201..."
    }),
    defineField({ name: "email", title: "البريد الإلكتروني", type: "email", group: "contact" }),
    defineField({
      name: "addressLines",
      title: "العنوان",
      type: "array",
      group: "basic",
      description: "قسّم العنوان إلى أسطر قصيرة لتظهر بشكل منظم.",
      of: [defineArrayMember({ type: "string" })]
    }),
    defineField({ name: "city", title: "المدينة", type: "string", group: "basic" }),
    defineField({ name: "governorate", title: "المحافظة", type: "string", group: "basic" }),
    defineField({ name: "country", title: "الدولة", type: "string", group: "basic" }),
    defineField({
      name: "googleMapsUrl",
      title: "رابط خرائط جوجل",
      type: "url",
      group: "basic",
      description: "رابط Google Maps العام للعيادة."
    }),
    defineField({ name: "latitude", title: "خط العرض", type: "number", group: "advanced" }),
    defineField({ name: "longitude", title: "خط الطول", type: "number", group: "advanced" }),
    defineField({
      name: "openingHours",
      title: "مواعيد العمل",
      type: "array",
      group: "basic",
      description: "أضف المواعيد كما ينبغي أن تظهر للزائر. لا تستخدمها لحجز مواعيد فردية.",
      of: [
        defineArrayMember({
          type: "object",
          preview: {
            select: { title: "days", time: "time", status: "status" },
            prepare({ title, time, status }) {
              return {
                title: title || "موعد عمل",
                subtitle: status === "closed" ? "مغلق" : time || "مفتوح"
              };
            }
          },
          fields: [
            defineField({
              name: "days",
              title: "الأيام",
              type: "string",
              validation: (Rule) => Rule.required().error("الأيام مطلوبة.")
            }),
            defineField({
              name: "time",
              title: "الوقت",
              type: "string",
              description: "مثال: 5:00 م - 9:00 م أو مغلق."
            }),
            defineField({
              name: "status",
              title: "الحالة",
              type: "string",
              initialValue: "open",
              options: {
                list: [
                  { title: "مفتوح", value: "open" },
                  { title: "مغلق", value: "closed" }
                ],
                layout: "radio"
              }
            })
          ]
        })
      ]
    }),
    defineField({
      name: "emergencyDisclaimer",
      title: "تنبيه الطوارئ",
      type: "text",
      rows: 3,
      group: "advanced",
      description: "تنبيه عام لا يغني عن الطوارئ. لا تضف نصائح علاجية فردية."
    }),
    defineField({
      name: "priceDisclaimer",
      title: "تنبيه الأسعار",
      type: "text",
      rows: 3,
      group: "advanced",
      description: "يوضح أن الأسعار إرشادية وقد تختلف حسب تقييم الطبيب."
    })
  ],
  preview: {
    select: { title: "clinicName", city: "city", mobile: "mobile" },
    prepare({ title, city, mobile }) {
      return {
        title: title || "بيانات العيادة",
        subtitle: [city, mobile].filter(Boolean).join(" - ") || "وثيقة واحدة فقط لبيانات العيادة"
      };
    }
  }
});
