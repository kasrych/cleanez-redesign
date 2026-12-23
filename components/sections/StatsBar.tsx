import {
  Clock,
  Receipt,
  ShieldCheck,
  SprayBottle,
} from "@phosphor-icons/react/dist/ssr";
import StatsCard from "@/components/ui/StatsCard";

const TRUST_STATS = [
  {
    title: "100% Verified",
    description: "NBI-cleared cleaners trained in person",
    Icon: ShieldCheck,
  },
  {
    title: "All-In Supplies",
    description: "We bring all the equipment and solutions",
    Icon: SprayBottle,
  },
  {
    title: "₱0 Hidden Fees",
    description: "See your exact price online before you book",
    Icon: Receipt,
  },
  {
    title: "24-Hr Guarantee",
    description: "Not spotless? We'll re-clean the area for free",
    Icon: Clock,
  },
] as const;

export default function StatsBar() {
  return (
    <section
      aria-label="CleanEZ trust guarantees"
      className="relative z-20 -mt-[56px] w-full pb-[var(--space-20)] md:-mt-[102px] md:pb-[var(--space-40)] lg:pb-[var(--space-48)]"
    >
      <div className="mx-auto w-full max-w-[1679px] px-[var(--padding-horizontal)]">
        <div className="grid grid-cols-1 gap-[var(--space-16)] md:grid-cols-2 lg:grid-cols-4">
          {TRUST_STATS.map(({ title, description, Icon }) => (
            <StatsCard
              key={title}
              icon={<Icon size={24} weight="regular" aria-hidden="true" />}
              title={title}
              description={description}
              className="h-full md:min-h-[204px]"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
