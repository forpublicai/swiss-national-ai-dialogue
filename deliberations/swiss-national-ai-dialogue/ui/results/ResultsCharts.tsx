"use client";

import type { ReactNode } from "react";

import { cn } from "@/components/ui";

import type { ResultsCopy } from "../../results-strings";
import {
  AGREEMENT_ITEMS,
  type AgreementItemKey,
  GROUP_DIFFERENCES,
  type GroupKey,
  SAMPLE_GAPS,
  SHARED_GOALS,
} from "../../results/round-1";

const pct = (value: number) =>
  `${Number.isInteger(value) ? value : value.toFixed(1)}%`;

const GROUP_ORDER: GroupKey[] = [
  "daily",
  "lessThanDaily",
  "under45",
  "age45to64",
  "age45plus",
  "age65plus",
  "de",
  "fr",
  "it",
  "en",
  "frIt",
];

export function ChartCard({
  title,
  source,
  note,
  children,
  data,
  showData,
}: {
  title: string;
  source: string;
  note?: string;
  children: ReactNode;
  data?: ReactNode;
  showData: string;
}) {
  return (
    <figure className="bg-card border-border flex w-full flex-col gap-5 rounded-lg border p-5 lg:p-7">
      <figcaption className="flex flex-col gap-1">
        <span className="text-foreground text-base font-bold lg:text-lg">
          {title}
        </span>
        <span className="text-muted-foreground text-xs">{source}</span>
      </figcaption>
      {children}
      {note && (
        <p className="text-muted-foreground text-xs leading-relaxed">{note}</p>
      )}
      {data && (
        <details className="text-sm">
          <summary className="text-secondary cursor-pointer font-semibold underline underline-offset-4">
            {showData}
          </summary>
          <div className="mt-3 overflow-x-auto">{data}</div>
        </details>
      )}
    </figure>
  );
}

function DataTable({
  head,
  rows,
}: {
  head: string[];
  rows: (string | number)[][];
}) {
  return (
    <table className="w-full border-collapse text-left text-xs tabular-nums">
      <thead>
        <tr>
          {head.map((cell, index) => (
            <th
              key={index}
              scope="col"
              className="border-border border-b px-2 py-1.5 font-semibold"
            >
              {cell}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={String(row[0])}>
            {row.map((cell, index) => (
              <td
                key={index}
                className="border-border border-b px-2 py-1.5 align-top"
              >
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function HeroBars({
  copy,
  keys,
}: {
  copy: ResultsCopy;
  keys: AgreementItemKey[];
}) {
  const items = keys.map((key) =>
    AGREEMENT_ITEMS.find((item) => item.key === key)!,
  );
  return (
    <ChartCard
      title={copy.hero.chartTitle}
      source={copy.source}
      showData={copy.showData}
    >
      <ul className="flex flex-col gap-4">
        {items.map((item) => (
          <li key={item.key} className="flex flex-col gap-1.5">
            <span className="text-foreground text-sm font-medium leading-snug">
              {copy.agreement.items[item.key]}
            </span>
            <div className="flex items-center gap-3">
              <div className="bg-muted h-7 flex-1 rounded-sm">
                <div
                  className="bg-primary h-full rounded-r-[4px]"
                  style={{ width: `${item.share}%` }}
                />
              </div>
              <span className="font-display text-foreground w-14 text-right text-xl font-bold">
                {Math.round(item.share)}%
              </span>
            </div>
          </li>
        ))}
      </ul>
    </ChartCard>
  );
}

// Position on a 50–100% axis.
const onHalfAxis = (value: number) => `${((value - 50) / 50) * 100}%`;

export function AgreementChart({ copy }: { copy: ResultsCopy }) {
  return (
    <ChartCard
      title={copy.agreement.chartTitle}
      source={copy.source}
      note={copy.agreement.chartNote}
      showData={copy.showData}
      data={
        <DataTable
          head={[
            copy.table.answer,
            copy.agreement.everyone,
            ...GROUP_ORDER.map((group) => copy.groups[group]),
          ]}
          rows={AGREEMENT_ITEMS.map((item) => [
            copy.agreement.items[item.key],
            pct(item.share),
            ...GROUP_ORDER.map((group) =>
              item.groups[group] === undefined ? "" : pct(item.groups[group]),
            ),
          ])}
        />
      }
    >
      <div className="text-muted-foreground flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
        <span className="flex items-center gap-2">
          <span className="bg-primary ring-card size-3 rounded-full ring-2" />
          {copy.agreement.everyone}
        </span>
        <span className="flex items-center gap-2">
          <span className="bg-secondary/25 h-2 w-6 rounded-full" />
          {copy.agreement.groupRange}
        </span>
      </div>
      <ul className="flex flex-col gap-5">
        {AGREEMENT_ITEMS.map((item) => {
          const values = Object.values(item.groups);
          const min = Math.min(...values);
          const max = Math.max(...values);
          return (
            <li key={item.key} className="flex flex-col gap-1.5">
              <span className="text-foreground text-sm leading-snug">
                {copy.agreement.items[item.key]}
              </span>
              <div className="flex items-center gap-3">
                <div className="relative h-6 flex-1">
                  <div className="bg-border absolute inset-x-0 top-1/2 h-px" />
                  <div
                    className="bg-secondary/25 absolute top-1/2 h-2 -translate-y-1/2 rounded-full"
                    style={{
                      left: onHalfAxis(min),
                      width: `calc(${onHalfAxis(max)} - ${onHalfAxis(min)})`,
                    }}
                  />
                  {GROUP_ORDER.filter(
                    (group) => item.groups[group] !== undefined,
                  ).map((group) => (
                    <span
                      key={group}
                      title={`${copy.groups[group]}: ${pct(item.groups[group]!)}`}
                      className="bg-secondary/70 absolute top-1/2 h-3 w-0.5 -translate-x-1/2 -translate-y-1/2 before:absolute before:-inset-x-1.5 before:-inset-y-1 before:content-['']"
                      style={{ left: onHalfAxis(item.groups[group]!) }}
                    />
                  ))}
                  <span
                    title={`${copy.agreement.everyone}: ${pct(item.share)}`}
                    className="bg-primary ring-card absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2"
                    style={{ left: onHalfAxis(item.share) }}
                  />
                </div>
                <span className="text-foreground w-12 text-right text-sm font-semibold tabular-nums">
                  {Math.round(item.share)}%
                </span>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="text-muted-foreground mr-15 flex justify-between text-[11px] tabular-nums">
        <span>50%</span>
        <span>75%</span>
        <span>100%</span>
      </div>
    </ChartCard>
  );
}

export function SharedGoalsChart({ copy }: { copy: ResultsCopy }) {
  return (
    <ChartCard
      title={copy.sharedGoals.chartTitle}
      source={copy.source}
      note={copy.sharedGoals.chartNote}
      showData={copy.showData}
      data={
        <DataTable
          head={[
            "",
            copy.table.share,
            copy.table.answer,
            copy.table.share,
            copy.table.answer,
            copy.table.share,
          ]}
          rows={SHARED_GOALS.map((goal) => {
            const labels = copy.sharedGoals.goals[goal.key];
            return [
              labels.goal,
              pct(goal.total),
              labels.a,
              pct(goal.options[0]),
              labels.b,
              pct(goal.options[1]),
            ];
          })}
        />
      }
    >
      <ul className="flex flex-col gap-7">
        {SHARED_GOALS.map((goal) => {
          const labels = copy.sharedGoals.goals[goal.key];
          return (
            <li key={goal.key} className="flex flex-col gap-2">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-foreground text-sm font-semibold leading-snug">
                  {labels.goal}
                </span>
                <span className="font-display text-foreground text-lg font-bold">
                  {goal.total}%
                </span>
              </div>
              <div className="bg-muted flex h-6 gap-0.5 rounded-sm">
                <div
                  title={`${labels.a}: ${goal.options[0]}%`}
                  className="bg-primary h-full rounded-l-sm"
                  style={{ width: `${goal.options[0]}%` }}
                />
                <div
                  title={`${labels.b}: ${goal.options[1]}%`}
                  className="bg-secondary h-full rounded-r-[4px]"
                  style={{ width: `${goal.options[1]}%` }}
                />
              </div>
              <div className="text-foreground/80 grid grid-cols-2 gap-3 text-xs leading-snug">
                <span className="flex gap-1.5">
                  <span className="bg-primary mt-1 size-2 shrink-0 rounded-sm" />
                  <span>
                    <strong className="tabular-nums">{goal.options[0]}%</strong>{" "}
                    {labels.a}
                  </span>
                </span>
                <span className="flex gap-1.5">
                  <span className="bg-secondary mt-1 size-2 shrink-0 rounded-sm" />
                  <span>
                    <strong className="tabular-nums">{goal.options[1]}%</strong>{" "}
                    {labels.b}
                  </span>
                </span>
              </div>
            </li>
          );
        })}
      </ul>
    </ChartCard>
  );
}

export function DifferencesChart({ copy }: { copy: ResultsCopy }) {
  return (
    <ChartCard
      title={copy.differences.chartTitle}
      source={copy.source}
      note={copy.differences.chartNote}
      showData={copy.showData}
      data={
        <DataTable
          head={[
            "",
            copy.table.group,
            copy.table.share,
            copy.table.group,
            copy.table.share,
          ]}
          rows={GROUP_DIFFERENCES.map((row) => [
            copy.differences.items[row.key],
            copy.groups[row.a.group],
            pct(row.a.share),
            copy.groups[row.b.group],
            pct(row.b.share),
          ])}
        />
      }
    >
      <ul className="flex flex-col gap-6">
        {GROUP_DIFFERENCES.map((row) => {
          const low = Math.min(row.a.share, row.b.share);
          const high = Math.max(row.a.share, row.b.share);
          return (
            <li key={row.key} className="flex flex-col gap-2">
              <span className="text-foreground text-sm font-semibold leading-snug">
                {copy.differences.items[row.key]}
              </span>
              <div className="relative h-5">
                <div className="bg-border absolute inset-x-0 top-1/2 h-px" />
                <div
                  className="bg-foreground/30 absolute top-1/2 h-0.5 -translate-y-1/2"
                  style={{ left: `${low}%`, width: `${high - low}%` }}
                />
                <span
                  title={`${copy.groups[row.a.group]}: ${pct(row.a.share)}`}
                  className="bg-primary ring-card absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2"
                  style={{ left: `${row.a.share}%` }}
                />
                <span
                  title={`${copy.groups[row.b.group]}: ${pct(row.b.share)}`}
                  className="bg-secondary ring-card absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-[2px] ring-2"
                  style={{ left: `${row.b.share}%` }}
                />
              </div>
              <div className="text-foreground/80 flex flex-wrap gap-x-5 gap-y-1 text-xs">
                <span className="flex items-center gap-1.5">
                  <span className="bg-primary size-2.5 rounded-full" />
                  {copy.groups[row.a.group]}{" "}
                  <strong className="tabular-nums">{pct(row.a.share)}</strong>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="bg-secondary size-2.5 rounded-[2px]" />
                  {copy.groups[row.b.group]}{" "}
                  <strong className="tabular-nums">{pct(row.b.share)}</strong>
                </span>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="text-muted-foreground flex justify-between text-[11px] tabular-nums">
        <span>0%</span>
        <span>50%</span>
        <span>100%</span>
      </div>
    </ChartCard>
  );
}

export function SampleGapChart({ copy }: { copy: ResultsCopy }) {
  return (
    <ChartCard
      title={copy.sample.gapTitle}
      source={copy.source}
      note={copy.sample.populationNote}
      showData={copy.showData}
      data={
        <DataTable
          head={["", copy.sample.participants, copy.sample.population]}
          rows={SAMPLE_GAPS.map((gap) => [
            copy.sample.gaps[gap.key],
            pct(gap.sample),
            pct(gap.population),
          ])}
        />
      }
    >
      <div className="text-muted-foreground flex flex-wrap gap-x-5 gap-y-2 text-xs">
        <span className="flex items-center gap-2">
          <span className="bg-primary size-2.5 rounded-sm" />
          {copy.sample.participants}
        </span>
        <span className="flex items-center gap-2">
          <span className="bg-secondary size-2.5 rounded-sm" />
          {copy.sample.population}
        </span>
      </div>
      <ul className="flex flex-col gap-5">
        {SAMPLE_GAPS.map((gap) => (
          <li key={gap.key} className="flex flex-col gap-1.5">
            <span className="text-foreground text-sm font-semibold">
              {copy.sample.gaps[gap.key]}
            </span>
            {(
              [
                ["primary", gap.sample, copy.sample.participants],
                ["secondary", gap.population, copy.sample.population],
              ] as const
            ).map(([tone, value, label]) => (
              <div key={tone} className="flex items-center gap-3">
                <div className="bg-muted h-4 flex-1 rounded-sm">
                  <div
                    title={`${label}: ${pct(value)}`}
                    className={cn(
                      "h-full rounded-r-[4px]",
                      tone === "primary" ? "bg-primary" : "bg-secondary",
                    )}
                    style={{ width: `${value}%` }}
                  />
                </div>
                <span className="text-foreground w-12 text-right text-xs font-semibold tabular-nums">
                  {pct(value)}
                </span>
              </div>
            ))}
          </li>
        ))}
      </ul>
    </ChartCard>
  );
}
