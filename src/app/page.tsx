import UsernameForm from "@/components/UsernameForm";
import BackgroundShapes from "@/components/BackgroundShapes";
import HeroText from "@/components/HeroText";

export default function Home() {
  return (
    <main className="relative flex min-h-screen items-center justify-center bg-grad-main px-4 py-16 sm:px-6">
      <BackgroundShapes />

      <div className="relative z-10 flex w-full max-w-md flex-col items-center text-center">
        <HeroText />
        <UsernameForm />

        <p className="mt-8 text-xs text-white/25">
          Data kamu hanya digunakan untuk keperluan ini saja.
        </p>
      </div>
    </main>
  );
}
