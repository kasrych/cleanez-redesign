import Image from "next/image";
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
      className="relative z-20 -mt-[56px] w-full pb-[var(--padding-vertical)] md:-mt-[102px] md:pb-[var(--space-40)] lg:pb-[var(--space-48)]"
    >
      <div className="mx-auto w-full max-w-[1679px] px-[var(--padding-horizontal)]">
        {/* White outer separation stroke */}
        <div className="rounded-[calc(var(--radius-12)+var(--space-12))] bg-surface-primary p-[var(--space-12)] md:rounded-[calc(var(--radius-12)+var(--space-16))] md:p-[var(--space-16)]">
          {/* Unified sunlit bar container */}
          <div className="relative overflow-hidden rounded-12">
            <Image
              src="/images/stats-bar-bg.webp"
              alt=""
              fill
              sizes="(max-width: 1679px) 100vw, 1679px"
              className="pointer-events-none select-none object-cover object-center"
              aria-hidden="true"
              priority
            />

            <div className="relative z-10 grid grid-cols-1 gap-0 px-[var(--space-8)] py-[var(--space-12)] md:grid-cols-2 md:px-[var(--space-24)] md:py-[var(--space-16)] lg:grid-cols-4">
              {TRUST_STATS.map(({ title, description, Icon }) => (
                <StatsCard
                  key={title}
                  icon={<Icon size={24} weight="regular" aria-hidden="true" />}
                  title={title}
                  description={description}
                  className="h-full"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
