import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";

export default function NotFound() {
  return (
    <>
      <PageHero title="Page not found" subtitle="The page you are looking for does not exist." compact />
      <section className="py-16 text-center">
        <Button href="/">Return home</Button>
      </section>
    </>
  );
}
