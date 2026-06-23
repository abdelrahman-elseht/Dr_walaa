import type {
  Article,
  Certificate,
  ClinicSettings,
  Doctor,
  Faq,
  HomePageData,
  Service,
  SiteSettings,
  Testimonial
} from "@/lib/types";

export const siteSettingsFallback: SiteSettings = {
  siteName: "عيادة د/ ولاء زين العابدين",
  defaultSeoTitle: "د/ ولاء زين العابدين | استشاري أمراض الصدر بالمحلة الكبرى",
  defaultSeoDescription:
    "الموقع الرسمي لعيادة د/ ولاء زين العابدين، استشاري أول أمراض الصدر والحساسية والجهاز التنفسي بالمحلة الكبرى.",
  keywords: [
    "دكتور صدر في المحلة الكبرى",
    "دكتور حساسية وصدر بالمحلة",
    "استشاري أمراض صدر المحلة الكبرى",
    "قياس وظائف الرئة في المحلة",
    "جلسات استنشاق بالمحلة الكبرى"
  ],
  primaryColor: "#078a63",
  secondaryColor: "#0b1f3a",
  fontFamily: "Readex Pro",
  socialLinks: []
};

export const doctorFallback: Doctor = {
  name: "د/ ولاء زين العابدين عبد الغني عوض",
  title: "استشاري أول أمراض الصدر والحساسية والجهاز التنفسي",
  shortBio:
    "رعاية متخصصة في أمراض الصدر والحساسية والجهاز التنفسي، مع تشخيص دقيق وخطة متابعة تناسب كل حالة.",
  longBio:
    "خبرة أكاديمية وعملية في تشخيص وعلاج أمراض الجهاز التنفسي الحادة والمزمنة، مع الاعتماد على وسائل متابعة دقيقة وخطة علاج مناسبة لكل مريض.\n\nالهدف هو تقديم رعاية طبية واضحة ومطمئنة تساعد المريض على التنفس بصورة أفضل وتحسين جودة حياته.",
  experienceYears: 15,
  degree: "دكتوراه الأمراض الصدرية - جامعة القاهرة",
  credentials: [
    "استشاري أول أمراض الصدر والحساسية والجهاز التنفسي",
    "عضو النقابة العامة لأطباء مصر",
    "خبرة أكثر من 15 عاماً"
  ],
  specialtyKeywords: ["أمراض الصدر", "الحساسية", "الجهاز التنفسي", "الربو", "قياس وظائف الرئة"],
  heroImage: {
    url: "/placeholders/hero-clinic.svg",
    alt: "طبيبة صدر تحمل جهازاً لوحياً دون إظهار الوجه"
  },
  photo: {
    url: "/placeholders/doctor-placeholder.svg",
    alt: "صورة تعريفية رمزية للطبيبة"
  }
};

export const clinicFallback: ClinicSettings = {
  clinicName: "عيادة د/ ولاء زين العابدين",
  phone: "040 / 2217071",
  phoneHref: "+20402217071",
  mobile: "0111 315 2400",
  mobileHref: "+201113152400",
  whatsapp: "0111 315 2400",
  whatsappUrl: "https://wa.me/201113152400",
  addressLines: ["ميدان المحطة", "بجوار بنزايون", "برج الأطباء", "الدور الخامس"],
  city: "المحلة الكبرى",
  governorate: "الغربية",
  country: "مصر",
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=30.9698728,31.1674042",
  latitude: 30.9698728,
  longitude: 31.1674042,
  openingHours: [
    { days: "السبت", time: "1:00 م - 4:00 م", status: "open" },
    { days: "الأحد - الأربعاء", time: "5:00 م - 9:00 م", status: "open" },
    { days: "الخميس والجمعة", time: "مغلق", status: "closed" }
  ],
  emergencyDisclaimer:
    "في حالات الطوارئ أو ضيق التنفس الشديد يرجى التوجه فوراً إلى أقرب طوارئ أو الاتصال بالإسعاف.",
  priceDisclaimer: "أي أسعار منشورة، إن وجدت، تكون إرشادية وقد تختلف حسب تقييم الطبيب والحالة."
};

export const servicesFallback: Service[] = [
  {
    title: "رسم قلب",
    slug: "ecg",
    summary: "فحص سريع يساعد الطبيب في تقييم الحالة العامة عند الحاجة قبل أو أثناء المتابعة.",
    body: "يتوفر رسم القلب داخل العيادة كفحص مساعد عند وجود أعراض أو احتياج طبي يحدده الطبيب أثناء الكشف.",
    iconKey: "heart-pulse",
    category: "فحوصات",
    priceMode: "hidden",
    currency: "EGP",
    showPrice: false,
    featured: true,
    order: 1,
    seo: {
      title: "رسم قلب في المحلة الكبرى | عيادة د/ ولاء",
      description: "فحص رسم قلب مساعد داخل العيادة حسب تقييم الطبيب في المحلة الكبرى."
    }
  },
  {
    title: "جلسات استنشاق",
    slug: "nebulizer-sessions",
    summary: "جلسات تنفسية وفق تقييم الطبيب للحالات التي قد تحتاج دعماً مؤقتاً للتنفس.",
    body: "تتوفر جلسات الاستنشاق داخل العيادة عند الحاجة، ويتم تحديد نوع الجلسة ومدتها حسب تقييم الحالة.",
    iconKey: "activity",
    category: "رعاية تنفسية",
    priceMode: "hidden",
    currency: "EGP",
    showPrice: false,
    featured: true,
    order: 2,
    seo: {
      title: "جلسات استنشاق بالمحلة الكبرى | عيادة د/ ولاء",
      description: "جلسات استنشاق للحالات المناسبة بعد الكشف وتقييم الطبيب."
    }
  },
  {
    title: "قياس وظائف الرئة",
    slug: "spirometry",
    summary: "قياس يساعد في تقييم كفاءة وسعة الرئة ومتابعة الاستجابة للعلاج.",
    body: "يساعد قياس وظائف الرئة في تقييم ضيق التنفس والربو وبعض أمراض الجهاز التنفسي، ويستخدم كجزء من الخطة التشخيصية عند الحاجة.",
    iconKey: "lungs",
    category: "تشخيص",
    priceMode: "hidden",
    currency: "EGP",
    showPrice: false,
    featured: true,
    order: 3,
    seo: {
      title: "قياس وظائف الرئة في المحلة الكبرى | عيادة د/ ولاء",
      description: "قياس كفاءة وسعة الرئة للمساعدة في التشخيص ومتابعة العلاج بالمحلة الكبرى."
    }
  }
];

export const certificatesFallback: Certificate[] = [
  {
    title: "دكتوراه الأمراض الصدرية",
    issuingOrganization: "كلية الطب، جامعة القاهرة - قصر العيني",
    category: "درجة علمية",
    altText: "شهادة دكتوراه الأمراض الصدرية من كلية الطب جامعة القاهرة",
    image: {
      url: "/certificates/doctorate-cairo-university.png",
      alt: "شهادة دكتوراه الأمراض الصدرية من جامعة القاهرة"
    },
    featured: true,
    order: 1
  },
  {
    title: "استشاري أول",
    issuingOrganization: "النقابة العامة لأطباء مصر",
    category: "اعتماد مهني",
    altText: "شهادة استشاري أول من النقابة العامة لأطباء مصر",
    image: {
      url: "/certificates/consultant-egyptian-medical-syndicate.png",
      alt: "شهادة استشاري أول من النقابة العامة لأطباء مصر"
    },
    featured: true,
    order: 2
  },
  {
    title: "شهادة تقدير",
    issuingOrganization: "UNICEF / المجلس القومي للسكان",
    issueYear: "2021",
    category: "تقدير",
    altText: "شهادة تقدير من اليونيسف والمجلس القومي للسكان لعام 2021",
    image: {
      url: "/certificates/unicef-appreciation-2021.png",
      alt: "شهادة تقدير من UNICEF والمجلس القومي للسكان"
    },
    featured: true,
    order: 3
  },
  {
    title: "Noninvasive Ventilation",
    issuingOrganization: "ورشة تدريبية متخصصة",
    issueYear: "2018",
    category: "تدريب",
    altText: "شهادة ورشة تدريبية متخصصة في التهوية غير التدخلية لعام 2018",
    image: {
      url: "/certificates/noninvasive-ventilation-workshop-2018.png",
      alt: "شهادة ورشة Noninvasive Ventilation لعام 2018"
    },
    featured: true,
    order: 4
  }
];

export const testimonialsFallback: Testimonial[] = [
  {
    displayName: "تقييم تجريبي 01",
    text: "شرح واضح واهتمام بالتفاصيل أثناء الكشف والمتابعة.",
    rating: 5,
    source: "manual",
    featured: true,
    order: 1
  },
  {
    displayName: "تقييم تجريبي 02",
    text: "تنظيم جيد في المواعيد وتعامل محترم داخل العيادة.",
    rating: 5,
    source: "manual",
    featured: true,
    order: 2
  },
  {
    displayName: "تقييم تجريبي 03",
    text: "متابعة دقيقة للحالة وخطة علاج واضحة.",
    rating: 5,
    source: "manual",
    featured: true,
    order: 3
  }
];

export const faqsFallback: Faq[] = [
  {
    question: "ما الحالات التي يتم علاجها في العيادة؟",
    answer:
      "أمراض الصدر والحساسية، ضيق التنفس والكحة، الربو، الالتهابات الصدرية، ومتابعة أمراض الرئة المزمنة حسب تقييم الطبيب.",
    category: "عام",
    order: 1
  },
  {
    question: "هل تتوفر جلسات استنشاق؟",
    answer: "نعم، تتوفر جلسات استنشاق وفقاً لتقييم الطبيب والحالة الصحية للمريض.",
    category: "الخدمات",
    order: 2
  },
  {
    question: "هل يتم قياس وظائف الرئة؟",
    answer: "نعم، يتم قياس كفاءة وسعة الرئة للمساعدة في التشخيص ومتابعة الاستجابة للعلاج.",
    category: "الخدمات",
    order: 3
  },
  {
    question: "ما مواعيد العمل؟",
    answer:
      "السبت من 1:00 م إلى 4:00 م، ومن الأحد إلى الأربعاء من 5:00 م إلى 9:00 م، والخميس والجمعة مغلق.",
    category: "المواعيد",
    order: 4
  },
  {
    question: "كيف يمكن حجز موعد؟",
    answer: "يمكن الحجز عبر الهاتف على 01113152400 أو التواصل على واتساب لتأكيد الموعد.",
    category: "الحجز",
    order: 5
  },
  {
    question: "أين تقع العيادة؟",
    answer: "المحلة الكبرى، ميدان المحطة، بجوار بنزايون، برج الأطباء، الدور الخامس.",
    category: "الموقع",
    order: 6
  }
];

export const articlesFallback: Article[] = [
  {
    title: "متى تحتاج إلى قياس وظائف الرئة؟",
    slug: "when-to-check-lung-function",
    summary: "تعرف على الحالات التي قد يطلب فيها الطبيب قياس كفاءة وسعة الرئة.",
    body: "قد يطلب الطبيب قياس وظائف الرئة عند وجود ضيق تنفس متكرر، كحة مزمنة، متابعة الربو، أو تقييم الاستجابة للعلاج. لا يغني الفحص عن الكشف الطبي، ويتم تفسيره حسب الأعراض والتاريخ المرضي.",
    category: "تثقيف صحي",
    author: "فريق العيادة",
    reviewer: "د/ ولاء زين العابدين",
    publishedAt: "2026-06-19",
    lastReviewedAt: "2026-06-19",
    sources: [],
    faq: [],
    order: 1,
    seo: {
      title: "متى تحتاج إلى قياس وظائف الرئة؟ | عيادة د/ ولاء",
      description: "معلومات مبسطة عن قياس وظائف الرئة ودوره في تقييم أمراض الصدر والتنفس."
    }
  }
];

export const fallbackHomeData: HomePageData = {
  site: siteSettingsFallback,
  doctor: doctorFallback,
  clinic: clinicFallback,
  services: servicesFallback,
  certificates: certificatesFallback,
  testimonials: testimonialsFallback,
  faqs: faqsFallback,
  articles: articlesFallback
};
