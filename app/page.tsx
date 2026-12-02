import Navbar from "@/components/Navbar";
import FeatureCard from "@/components/FeatureCard";
import Button from "@/components/Button";

const features = [
  {
    title: "اتجاه RTL حقيقي",
    description:
      "الصفحة كلها من اليمين لليسار: الترويسة، القوائم، النماذج، والهوامش المنطقية التي تنقلب تلقائياً.",
  },
  {
    title: "خط عربي مضبوط",
    description:
      "خط Cairo عبر next/font مع تحميل محسّن، وجاهز للتبديل إلى Tajawal أو IBM Plex Sans Arabic بسطر واحد.",
  },
  {
    title: "جاهز للتوسّع",
    description:
      "Next.js App Router و TypeScript و Tailwind CSS 4: أضف صفحاتك ومكوّناتك وابنِ عليها مباشرة.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="mx-auto max-w-5xl px-6">
        {/* قسم البطل */}
        <section className="py-20 text-center">
          <p className="text-sm font-semibold text-brand-600">
            قالب بداية مجاني ومفتوح المصدر
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-snug text-brand-900 sm:text-5xl">
            ابنِ موقعك العربي
            <br />
            بالاتجاه الصحيح من أول سطر
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
            قالب Next.js و Tailwind CSS مصمم عربي أولاً: اتجاه من اليمين لليسار
            في كل شيء، خط عربي واضح، ومكوّنات جاهزة تبدأ منها.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <Button href="#features">شاهد المزايا</Button>
            <Button href="https://github.com/nilowave-studio/arabic-rtl-starter" variant="secondary">
              الكود على GitHub
            </Button>
          </div>
        </section>

        {/* المزايا */}
        <section id="features" className="grid gap-6 pb-20 sm:grid-cols-3">
          {features.map((f) => (
            <FeatureCard key={f.title} title={f.title} description={f.description} />
          ))}
        </section>

        {/* مثال اتجاه مختلط */}
        <section className="rounded-2xl border border-gray-200 bg-gray-50 p-8 pb-10">
          <h2 className="text-xl font-bold text-brand-900">نص عربي مع أرقام وأسعار</h2>
          <p className="mt-3 text-gray-600 nums-latin">
            الخطة الشهرية: 149 جنيه بدلاً من 299 جنيه — خصم 50% حتى نهاية الشهر.
            الدفع متاح بجميع البطاقات، والإلغاء في أي وقت.
          </p>
        </section>

        <footer className="py-12 text-center text-sm text-gray-500">
          <p>
            صُنع بواسطة{" "}
            <a
              href="https://nilowave.pages.dev/"
              className="font-semibold text-brand-600 hover:underline"
            >
              Nilowave
            </a>{" "}
            — From the land of the Nile to the world.
          </p>
          <p className="mt-1">رخصة MIT — استخدمه وعدّله بحرية.</p>
        </footer>
      </main>
    </div>
  );
}
