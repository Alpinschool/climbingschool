import type { UnitId } from "../lib/sites";

/** Content entries for listings. Do not invent dates, prices, capacity, levels, contacts, or named instructors. */
export const listingCourses = [
  {
    id: "course-alpine-intro",
    unit: "alpine" as UnitId,
    titles: {
      fa: "آشنایی با کوهنوردی",
      en: "Intro to mountaineering",
      ar: "مقدمة في تسلق الجبال",
      fr: "Introduction à l’alpinisme",
      de: "Einführung Bergsteigen",
    },
  },
  {
    id: "course-sport-safety",
    unit: "sport" as UnitId,
    titles: {
      fa: "ایمنی در سنگ‌نوردی و صعود ورزشی",
      en: "Rock and sport climbing safety",
      ar: "سلامة تسلق الصخور والتسلق الرياضي",
      fr: "Sécurité escalade et escalade sportive",
      de: "Sicherheit Fels- und Sportklettern",
    },
  },
  {
    id: "course-ski-tour",
    unit: "ski" as UnitId,
    titles: {
      fa: "مبانی کوهنوردی با اسکی",
      en: "Mountaineering with skis basics",
      ar: "أساسيات تسلق الجبال بالتزلج",
      fr: "Bases de l’alpinisme à skis",
      de: "Grundlagen Bergsteigen mit Ski",
    },
  },
] as const;

export const listingPrograms = [
  {
    id: "prog-alborz",
    unit: "alpine" as UnitId,
    region: "domestic",
    titles: {
      fa: "صعود آموزشی رشته‌کوه البرز",
      en: "Alborz training ascent",
      ar: "صعود تدريبي في جبال البرز",
      fr: "Ascension formative dans l’Elbourz",
      de: "Ausbildungstour im Elburs",
    },
  },
  {
    id: "prog-intl",
    unit: "alpine" as UnitId,
    region: "international",
    titles: {
      fa: "برنامه صعود بین‌المللی",
      en: "International climb program",
      ar: "برنامج صعود دولي",
      fr: "Programme de course international",
      de: "Internationales Tourenprogramm",
    },
  },
] as const;

export const listingDestinations = [
  {
    id: "dest-tochal",
    titles: {
      fa: "توچال و خط‌الرأس‌های نزدیک تهران",
      en: "Tochal and nearby ridges",
      ar: "توچال والقمم القريبة من طهران",
      fr: "Tochal et crêtes proches",
      de: "Tochal und nahe Grate",
    },
  },
] as const;

export const listingReports = [
  {
    id: "rep-1",
    unit: "alpine" as UnitId,
    titles: {
      fa: "صعود یک‌روزه آموزشی",
      en: "One-day training climb",
      ar: "صعود تدريبي ليوم واحد",
      fr: "Course formative d’une journée",
      de: "Eintägige Ausbildungstour",
    },
  },
] as const;

/** No named instructors until real information is provided. */
export const listingInstructors = [] as const;

/** No news items until real information is provided. */
export const listingNews = [] as const;
