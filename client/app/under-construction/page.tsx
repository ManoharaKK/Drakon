import Image from "next/image";

export default function UnderConstructionPage() {
  return (
    <section className="flex min-h-dvh flex-col items-center justify-center bg-black px-6 py-16 text-center text-white">
      <Image
        src="/images/logo/logowhite.png"
        alt="DRAKON"
        width={180}
        height={48}
        priority
        className="h-10 w-auto object-contain sm:h-12"
      />
      <p className="est mt-10 tracking-[0.35em] text-white/70">COMING SOON</p>
      <h1 className="heroo-title mt-4 max-w-5xl text-white">
        Under construction
      </h1>
      <p className="description mx-auto mt-6 max-w-xl text-white/80">
        DRAKON is not published yet. Sri Lanka&apos;s calisthenics platform is
        being finished, and the full site will open here when it is ready.
      </p>
      <a
        href="mailto:kavindamanoharak@gmail.com"
        className="mt-8 text-sm tracking-wide text-white underline underline-offset-4"
      >
        kavindamanoharak@gmail.com
      </a>
    </section>
  );
}
