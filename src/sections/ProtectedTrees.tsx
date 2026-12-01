import { useEffect, useId, useMemo, useState } from "react";
import { motion } from "motion/react";
import { Maximize2, Minimize2, TreeDeciduous } from "lucide-react";
import {
  PROTECTED_TREES,
  type TreeCategory,
  type TreeSpecies,
} from "../data/trees";
import { Container, Eyebrow } from "../components/ui";
import { EASE, Reveal, SplitText } from "../components/motion";
import {
  areAllTreesExpanded,
  distributeIntoColumns,
  expandAllVisibleTrees,
  filterTrees,
  minimizeAllVisibleTrees,
  toggleTreeExpanded,
} from "../utils/treeDeck";
import { cn } from "../utils/cn";

const FILTERS: { id: TreeCategory; label: string }[] = [
  { id: "all", label: "All species" },
  { id: "threatened", label: "Red List threatened" },
  { id: "heritage", label: "Protected heritage" },
];

function useColumnCount(): number {
  const [cols, setCols] = useState<number>(() => {
    if (typeof window === "undefined") return 3;
    if (window.matchMedia("(min-width: 1024px)").matches) return 3;
    if (window.matchMedia("(min-width: 768px)").matches) return 2;
    return 1;
  });

  useEffect(() => {
    const mqLg = window.matchMedia("(min-width: 1024px)");
    const mqMd = window.matchMedia("(min-width: 768px)");

    const update = () => {
      if (mqLg.matches) setCols(3);
      else if (mqMd.matches) setCols(2);
      else setCols(1);
    };

    update();
    mqLg.addEventListener("change", update);
    mqMd.addEventListener("change", update);
    return () => {
      mqLg.removeEventListener("change", update);
      mqMd.removeEventListener("change", update);
    };
  }, []);

  return cols;
}

function TreePhoto({
  src,
  alt,
  commonName,
  className,
}: {
  src: string;
  alt: string;
  commonName: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={cn(
          "flex h-full w-full flex-col items-center justify-center gap-2 bg-paper-2 p-4 text-center text-ink/45",
          className,
        )}
      >
        <TreeDeciduous className="size-6" strokeWidth={1.5} />
        <span className="font-serif text-sm">{commonName}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={cn("h-full w-full object-cover", className)}
    />
  );
}

function TreeSpecimenCard({
  tree,
  expanded,
  onToggle,
  uid,
}: {
  tree: TreeSpecies;
  expanded: boolean;
  onToggle: () => void;
  uid: string;
}) {
  const panelId = `${uid}-panel-${tree.id}`;

  if (!expanded) {
    return (
      <article
        data-testid={`tree-card-${tree.id}`}
        data-state="minimized"
        className="rounded-[20px] bg-paper-2/85 p-3 shadow-ring transition-[background-color,box-shadow] duration-200 hover:bg-white hover:shadow-ring-lg"
      >
        <div className="flex items-center gap-3.5">
          <div className="size-14 shrink-0 overflow-hidden rounded-[12px] bg-paper-3">
            <TreePhoto
              src={tree.image}
              alt={tree.alt}
              commonName={tree.commonName}
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate font-mono text-[10px] uppercase tracking-[0.14em] text-ink/50 tabular-nums">
              {tree.number} · {tree.shortStatus}
            </p>
            <h3 className="mt-0.5 truncate font-serif text-[1.18rem] leading-[1.2] tracking-[-0.015em] text-ink">
              {tree.commonName}
            </h3>
            <p className="truncate font-serif italic text-[13px] text-ink/55">
              {tree.botanicalName}
            </p>
          </div>
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={false}
            aria-controls={panelId}
            aria-label={`Maximize ${tree.commonName}`}
            title={`Maximize ${tree.commonName}`}
            className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-ink shadow-ring transition-[background-color,color,box-shadow,transform] duration-150 hover:bg-forest hover:text-paper hover:shadow-ring-lg active:scale-95"
          >
            <Maximize2 className="size-[17px]" strokeWidth={1.75} />
          </button>
        </div>
      </article>
    );
  }

  return (
    <article
      data-testid={`tree-card-${tree.id}`}
      data-state="maximized"
      className="group/card rounded-[24px] bg-white/75 p-4 shadow-ring transition-[background-color,box-shadow] duration-200 hover:bg-white hover:shadow-ring-lg"
    >
      <div className="aspect-[4/3] w-full overflow-hidden rounded-[16px] bg-paper-2">
        <TreePhoto
          src={tree.image}
          alt={tree.alt}
          commonName={tree.commonName}
          className="transition-transform duration-500 ease-out group-hover/card:scale-[1.02]"
        />
      </div>

      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink/50 tabular-nums">
            {tree.number} · {tree.shortStatus}
          </p>
          <h3 className="mt-1.5 font-serif text-[1.45rem] leading-[1.15] tracking-[-0.02em] text-ink">
            {tree.commonName}
          </h3>
          <p className="mt-0.5 font-serif italic text-[14.5px] text-ink/60">
            {tree.botanicalName}
          </p>
        </div>

        <button
          type="button"
          onClick={onToggle}
          aria-expanded={true}
          aria-controls={panelId}
          aria-label={`Minimize ${tree.commonName}`}
          title={`Minimize ${tree.commonName}`}
          className="grid size-11 shrink-0 place-items-center rounded-full bg-paper/80 text-ink shadow-ring transition-[background-color,box-shadow,transform] duration-150 hover:bg-paper-2 hover:shadow-ring-lg active:scale-95"
        >
          <Minimize2 className="size-[17px]" strokeWidth={1.75} />
        </button>
      </div>

      <motion.div
        id={panelId}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: EASE }}
        className="mt-3.5 pt-3.5 shadow-hairline-top"
      >
        <p className="text-[14.5px] leading-[1.65] text-ink/72">
          {tree.summary}
        </p>
        <dl className="mt-3.5 space-y-1.5 pt-3 shadow-hairline-top text-[12.5px] leading-[1.5]">
          <div className="flex gap-3">
            <dt className="w-[4.75rem] shrink-0 whitespace-nowrap pt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink/45">
              Habitat
            </dt>
            <dd className="text-ink/70">{tree.habitat}</dd>
          </div>
          <div className="flex gap-3">
            <dt className="w-[4.75rem] shrink-0 whitespace-nowrap pt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ember">
              Site care
            </dt>
            <dd className="text-ink/70">{tree.protectionNote}</dd>
          </div>
        </dl>
      </motion.div>
    </article>
  );
}

export function ProtectedTrees() {
  const [category, setCategory] = useState<TreeCategory>("all");
  const [expandedIds, setExpandedIds] = useState<Set<string>>(
    () => new Set(PROTECTED_TREES.map((tree) => tree.id)),
  );
  const columnCount = useColumnCount();
  const uid = useId();

  const visibleTrees = useMemo(
    () => filterTrees(PROTECTED_TREES, category),
    [category],
  );

  const columns = useMemo(
    () => distributeIntoColumns(visibleTrees, columnCount),
    [visibleTrees, columnCount],
  );

  const expandedVisibleCount = useMemo(
    () => visibleTrees.filter((tree) => expandedIds.has(tree.id)).length,
    [visibleTrees, expandedIds],
  );

  const allExpanded = areAllTreesExpanded(visibleTrees, expandedIds);

  const counts = useMemo(
    () => ({
      all: PROTECTED_TREES.length,
      threatened: PROTECTED_TREES.filter((t) => t.category === "threatened")
        .length,
      heritage: PROTECTED_TREES.filter((t) => t.category === "heritage").length,
    }),
    [],
  );

  return (
    <section id="protected-trees" className="py-20 md:py-28">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow>Protected &amp; endangered flora</Eyebrow>
            </Reveal>
            <SplitText
              text="Twelve South Coast trees we *safeguard.*"
              className="mt-5 font-serif text-[clamp(2.3rem,5vw,4.3rem)] leading-[1.03] tracking-[-0.03em]"
            />
          </div>
          <Reveal delay={0.12} className="lg:col-span-5">
            <p className="max-w-[46ch] text-base leading-[1.7] text-ink/68 lg:ml-auto">
              Along the South Coast and Pondoland escarpment, properties often
              border indigenous trees protected under the National Forests Act
              or the SANBI Red List. We identify every specimen before work
              begins.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.08}>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-y border-ink/10 py-4">
            <div
              role="group"
              aria-label="Filter trees by conservation status"
              className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-paper-2 p-1 shadow-ring"
            >
              {FILTERS.map((f) => {
                const active = category === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setCategory(f.id)}
                    aria-pressed={active}
                    className={cn(
                      "min-h-10 rounded-lg px-3.5 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 transition-[background-color,color,box-shadow] duration-150",
                      active
                        ? "bg-white text-ink shadow-ring"
                        : "text-ink/65 hover:text-ink",
                    )}
                  >
                    {f.label}{" "}
                    <span className="ml-1 font-mono text-[11px] tabular-nums text-ink/45">
                      {counts[f.id]}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span
                data-testid="expanded-count"
                className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink/50 tabular-nums whitespace-nowrap"
              >
                {expandedVisibleCount} of {visibleTrees.length} expanded
              </span>
              {!allExpanded && (
                <button
                  type="button"
                  onClick={() =>
                    setExpandedIds((prev) =>
                      expandAllVisibleTrees(visibleTrees, prev),
                    )
                  }
                  className="inline-flex h-10 items-center gap-2 rounded-xl bg-white/85 px-4 text-[13.5px] font-medium text-ink shadow-ring whitespace-nowrap shrink-0 transition-[background-color,box-shadow,transform] duration-150 hover:bg-white hover:shadow-ring-lg active:scale-[0.98]"
                >
                  <Maximize2 className="size-3.5" strokeWidth={1.75} />
                  Expand all
                </button>
              )}
              {expandedVisibleCount > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    setExpandedIds((prev) =>
                      minimizeAllVisibleTrees(visibleTrees, prev),
                    )
                  }
                  className="inline-flex h-10 items-center gap-2 rounded-xl bg-white/85 px-4 text-[13.5px] font-medium text-ink shadow-ring whitespace-nowrap shrink-0 transition-[background-color,box-shadow,transform] duration-150 hover:bg-white hover:shadow-ring-lg active:scale-[0.98]"
                >
                  <Minimize2 className="size-3.5" strokeWidth={1.75} />
                  Minimize all
                </button>
              )}
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 items-start gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {columns.map((column, colIdx) => (
            <div key={colIdx} className="flex flex-col gap-5 md:gap-6">
              {column.map((tree) => (
                <TreeSpecimenCard
                  key={tree.id}
                  tree={tree}
                  expanded={expandedIds.has(tree.id)}
                  onToggle={() =>
                    setExpandedIds((prev) => toggleTreeExpanded(prev, tree.id))
                  }
                  uid={uid}
                />
              ))}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
