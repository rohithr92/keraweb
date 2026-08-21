import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/icons";

type ComingSoonProps = {
  title: string;
  description: string;
};

export function ComingSoon({ title, description }: ComingSoonProps) {
  return (
    <section className="bg-cream px-5 py-28 md:px-8 md:py-36">
      <div className="mx-auto max-w-3xl text-center">
        <p className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-earth">
          Coming soon
        </p>
        <h1 className="mt-4 font-display text-4xl text-ink md:text-5xl">{title}</h1>
        <p className="mx-auto mt-5 max-w-xl font-body text-base leading-relaxed text-ink-muted md:text-lg">
          {description}
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href="/" variant="primary">
            Back to home
          </Button>
          <Button href="/products" variant="secondary">
            Shop Now
            <Icon name="arrow" className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
