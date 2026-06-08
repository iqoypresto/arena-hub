import Button from "../../../../components/ui/Button";


export default function CTA() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="rounded-3xl bg-slate-950 p-12 text-white">
          <h2 className="text-5xl font-black">
            Ready To Play?
          </h2>

          <p className="mt-4 text-slate-300">
            Bergabung dan temukan venue
            olahraga favoritmu sekarang.
          </p>

          <Button className="mt-8">
            Join Now
          </Button>
          
        </div>
      </div>
    </section>
  );
}