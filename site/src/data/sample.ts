import type { UnitId } from "../lib/sites";

/** All entries are replaceable sample content — never present as final. */
export const sampleCourses = [
  {
    id: "course-alpine-intro",
    sample: true,
    unit: "alpine" as UnitId,
    titles: {
      fa: "آشنایی با کوهنوردی آلپی (نمونه)",
      en: "Intro to alpine mountaineering (sample)",
      ar: "مقدمة في التسلق الألبي (نموذج)",
      fr: "Introduction à l’alpinisme (exemple)",
      de: "Einführung Alpinismus (Beispiel)",
    },
    levels: {
      fa: "مقدماتی — نمونه",
      en: "Beginner — sample",
      ar: "مبتدئ — نموذج",
      fr: "Débutant — exemple",
      de: "Anfänger — Beispiel",
    },
  },
  {
    id: "course-sport-safety",
    sample: true,
    unit: "sport" as UnitId,
    titles: {
      fa: "ایمنی در سنگ‌نوردی ورزشی (نمونه)",
      en: "Sport climbing safety (sample)",
      ar: "سلامة التسلق الرياضي (نموذج)",
      fr: "Sécurité en escalade sportive (exemple)",
      de: "Sicherheit Sportklettern (Beispiel)",
    },
    levels: {
      fa: "متوسط — نمونه",
      en: "Intermediate — sample",
      ar: "متوسط — نموذج",
      fr: "Intermédiaire — exemple",
      de: "Fortgeschritten — Beispiel",
    },
  },
  {
    id: "course-ski-tour",
    sample: true,
    unit: "ski" as UnitId,
    titles: {
      fa: "مبانی کوهنوردی با اسکی (نمونه)",
      en: "Ski mountaineering basics (sample)",
      ar: "أساسيات تسلق الجبال بالتزلج (نموذج)",
      fr: "Bases du ski-alpinisme (exemple)",
      de: "Grundlagen Skibergsteigen (Beispiel)",
    },
    levels: {
      fa: "مقدماتی تا متوسط — نمونه",
      en: "Beginner to intermediate — sample",
      ar: "مبتدئ إلى متوسط — نموذج",
      fr: "Débutant à intermédiaire — exemple",
      de: "Anfänger bis Fortgeschritten — Beispiel",
    },
  },
] as const;

export const samplePrograms = [
  {
    id: "prog-alborz",
    sample: true,
    unit: "alpine" as UnitId,
    region: "domestic",
    titles: {
      fa: "صعود آموزشی رشته‌کوه البرز (نمونه)",
      en: "Alborz training ascent (sample)",
      ar: "صعود تدريبي في جبال البرز (نموذج)",
      fr: "Ascension formative dans l’Elbourz (exemple)",
      de: "Ausbildungstour im Elburs (Beispiel)",
    },
    dates: {
      fa: "تاریخ نمونه — اعلام نشده",
      en: "Sample date — not confirmed",
      ar: "تاريخ نموذجي — غير مؤكد",
      fr: "Date exemple — non confirmée",
      de: "Beispieldatum — nicht bestätigt",
    },
  },
  {
    id: "prog-intl",
    sample: true,
    unit: "alpine" as UnitId,
    region: "international",
    titles: {
      fa: "برنامه صعود بین‌المللی نمونه",
      en: "Sample international climb program",
      ar: "برنامج صعود دولي نموذجي",
      fr: "Programme de course international (exemple)",
      de: "Internationales Tourenprogramm (Beispiel)",
    },
    dates: {
      fa: "فصل نمونه — اعلام نشده",
      en: "Sample season — not confirmed",
      ar: "موسم نموذجي — غير مؤكد",
      fr: "Saison exemple — non confirmée",
      de: "Beispielsaison — nicht bestätigt",
    },
  },
] as const;

export const sampleDestinations = [
  {
    id: "dest-tochal",
    sample: true,
    titles: {
      fa: "توچال و خط‌الرأس‌های نزدیک تهران (نمونه)",
      en: "Tochal and nearby ridges (sample)",
      ar: "توچال والقمم القريبة من طهران (نموذج)",
      fr: "Tochal et crêtes proches (exemple)",
      de: "Tochal und nahe Grate (Beispiel)",
    },
  },
  {
    id: "dest-intl-sample",
    sample: true,
    titles: {
      fa: "مقصد بین‌المللی نمونه (نام دقیق اعلام نشده)",
      en: "Sample international destination (name TBD)",
      ar: "مقصد دولي نموذجي (الاسم لاحقًا)",
      fr: "Destination internationale exemple (nom à préciser)",
      de: "Internationales Beispielziel (Name folgt)",
    },
  },
] as const;

export const sampleReports = [
  {
    id: "rep-1",
    sample: true,
    unit: "alpine" as UnitId,
    titles: {
      fa: "گزارش نمونه: صعود یک‌روزه آموزشی",
      en: "Sample report: one-day training climb",
      ar: "تقرير نموذجي: صعود تدريبي ليوم واحد",
      fr: "Compte rendu exemple : course formative d’une journée",
      de: "Beispielbericht: eintägige Ausbildungstour",
    },
    summaries: {
      fa: "خلاصه نمونه — جزئیات واقعی پس از اجرای برنامه منتشر می‌شود.",
      en: "Sample summary — real details publish after a completed program.",
      ar: "ملخص نموذجي — التفاصيل الحقيقية بعد إتمام البرنامج.",
      fr: "Résumé exemple — détails réels après une course réalisée.",
      de: "Beispielzusammenfassung — echte Details nach Abschluss.",
    },
  },
] as const;

export const sampleInstructors = [
  {
    id: "inst-1",
    sample: true,
    names: {
      fa: "مربی نمونه الف",
      en: "Sample instructor A",
      ar: "مدرب نموذجي أ",
      fr: "Encadrant exemple A",
      de: "Beispiel-Ausbilder A",
    },
    roles: {
      fa: "آموزش آلپی — شرح نمونه",
      en: "Alpine training — sample blurb",
      ar: "تدريب ألبي — وصف نموذجي",
      fr: "Formation alpine — texte exemple",
      de: "Alpin-Ausbildung — Beispieltext",
    },
  },
  {
    id: "inst-2",
    sample: true,
    names: {
      fa: "مربی نمونه ب",
      en: "Sample instructor B",
      ar: "مدرب نموذجي ب",
      fr: "Encadrant exemple B",
      de: "Beispiel-Ausbilder B",
    },
    roles: {
      fa: "سنگ‌نوردی ورزشی — شرح نمونه",
      en: "Sport climbing — sample blurb",
      ar: "تسلق رياضي — وصف نموذجي",
      fr: "Escalade sportive — texte exemple",
      de: "Sportklettern — Beispieltext",
    },
  },
] as const;

export const sampleNews = [
  {
    id: "news-1",
    sample: true,
    titles: {
      fa: "خبر نمونه: به‌روزرسانی ساختار سایت",
      en: "Sample news: site structure update",
      ar: "خبر نموذجي: تحديث هيكل الموقع",
      fr: "Actu exemple : mise à jour de la structure du site",
      de: "Beispiel-News: Struktur-Update der Website",
    },
    dates: {
      fa: "تاریخ نمونه",
      en: "Sample date",
      ar: "تاريخ نموذجي",
      fr: "Date exemple",
      de: "Beispieldatum",
    },
  },
] as const;
