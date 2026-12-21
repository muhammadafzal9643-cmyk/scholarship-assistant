import { formatDate, formatMoney, levelLabel, deadlineState } from "@/lib/format";
import type { DegreeLevel } from "@/lib/format";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";
import type { OpportunityCard } from "@/lib/queries";
import SaveButton from "@/app/_components/save-button";

const LEVEL_STYLES: Record<string, string> = {
  mphil: "bg-sky-50 text-sky-700 ring-sky-600/20 dark:bg-sky-950 dark:text-sky-300 dark:ring-sky-500/30",
  ms: "bg-violet-50 text-violet-700 ring-violet-600/20 dark:bg-violet-950 dark:text-violet-300 dark:ring-violet-500/30",
  phd: "bg-emerald-50 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950 dark:text-emerald-300 dark:ring-emerald-500/30",
  postdoc:
    "bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-950 dark:text-amber-300 dark:ring-amber-500/30",
};

export default function OpportunityCardView({
  opportunity,
  locale,
  saved,
  canSave,
}: {
  opportunity: OpportunityCard;
  locale: Locale;
  saved: boolean;
  canSave: boolean;
}) {
  const t = getDictionary(locale);
  const level = opportunity.level as DegreeLevel;
  const state = deadlineState(opportunity.deadline);
  const stipend = formatMoney(
    opportunity.stipendAmount ? Number(opportunity.stipendAmount) : null,
    opportunity.stipendCurrency,
  );

  return (
    <article className="flex flex-col gap-3 rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${LEVEL_STYLES[level] ?? LEVEL_STYLES.phd}`}
        >
          {levelLabel(level)}
        </span>
        <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
          {opportunity.field}
        </span>
        {state === "soon" && (
          <span className="rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-red-700 ring-1 ring-inset ring-red-600/20 dark:bg-red-950 dark:text-red-300 dark:ring-red-500/30">
            {t.search.closingIn.replace("{days}", String(daysUntil(opportunity.deadline)))}
          </span>
        )}
        {state === "closed" && (
          <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
            {t.search.closedAgo}
          </span>
        )}
      </div>

      <h3 className="text-lg font-semibold leading-snug text-zinc-900 dark:text-zinc-50">
        {opportunity.title}
      </h3>

      <div className="text-sm text-zinc-600 dark:text-zinc-400">
        <span className="font-medium text-zinc-800 dark:text-zinc-200">
          {opportunity.universityName}
        </span>
        {opportunity.worldRank != null && (
          <span className="ms-2 text-xs text-emerald-700 dark:text-emerald-400">
            {t.search.rank.replace("{rank}", String(opportunity.worldRank))}
          </span>
        )}
        <span className="block">
          {opportunity.universityCity}, {opportunity.universityCountry} · {opportunity.departmentName}
        </span>
      </div>

      <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{opportunity.summary}</p>

      {opportunity.professorName && (
        <div className="rounded-lg bg-zinc-50 p-3 text-sm dark:bg-zinc-800/60">
          <p className="font-medium text-zinc-800 dark:text-zinc-200">
            {t.search.professor}: {opportunity.professorName}
          </p>
          <p className="text-zinc-600 dark:text-zinc-400">
            {t.search.researchInterests}: {opportunity.professorInterests}
          </p>
          <a
            href={`mailto:${opportunity.professorEmail}`}
            className="text-emerald-700 hover:underline dark:text-emerald-400"
          >
            {opportunity.professorEmail}
          </a>
        </div>
      )}

      <dl className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
        <div>
          <dt className="text-zinc-500 dark:text-zinc-400">{t.search.deadline}</dt>
          <dd className="font-medium text-zinc-800 dark:text-zinc-200">
            {opportunity.deadline ? formatDate(opportunity.deadline) : t.search.noDeadline}
          </dd>
        </div>
        <div>
          <dt className="text-zinc-500 dark:text-zinc-400">{t.search.funding}</dt>
          <dd className="font-medium text-zinc-800 dark:text-zinc-200">
            {opportunity.funded ? stipend : opportunity.fundingSummary}
          </dd>
        </div>
      </dl>

      <details className="group">
        <summary className="cursor-pointer list-none text-sm font-medium text-emerald-700 hover:underline dark:text-emerald-400">
          {t.search.eligibility} & {t.search.requirements}
        </summary>
        <div className="mt-2 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
          <p>
            <span className="font-medium text-zinc-800 dark:text-zinc-200">{t.search.eligibility}: </span>
            {opportunity.eligibility}
          </p>
          <p>
            <span className="font-medium text-zinc-800 dark:text-zinc-200">{t.search.requirements}: </span>
            {opportunity.requirements}
          </p>
          <p>
            <span className="font-medium text-zinc-800 dark:text-zinc-200">{t.search.positions}: </span>
            {opportunity.positions}
          </p>
        </div>
      </details>

      <div className="mt-auto flex flex-wrap items-center gap-2 pt-1">
        {opportunity.funded && (
          <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-600/10 px-3 py-1.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
            {t.dashboard.fundedOpportunities}
          </span>
        )}
        {opportunity.universityWebsite && (
          <a
            href={opportunity.universityWebsite}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg px-3 py-1.5 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
          >
            {t.search.visit}
          </a>
        )}
        <div className="ms-auto">
          <SaveButton
            opportunityId={opportunity.id}
            initialSaved={saved}
            canSave={canSave}
            labels={{ save: t.search.save, saved: t.search.saved, unsave: t.search.unsave }}
            compact
          />
        </div>
      </div>
    </article>
  );
}

function daysUntil(deadline: string | null): number {
  if (!deadline) return 0;
  const d = new Date(deadline + "T00:00:00Z");
  const now = new Date();
  const utcNow = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  return Math.round((d.getTime() - utcNow) / 86_400_000);
}
