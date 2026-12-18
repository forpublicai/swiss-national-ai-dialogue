"use client";

import type { ReactNode } from "react";

import type { ResultsCopy } from "../../results-strings";
import { COMMON_GROUND, SHARED_GOALS } from "../../results/round-1";

const pct = (value: number) => `${Math.round(value)}%`;

function ChartCard({
  title,
  note,
  copy,
  data,
  children,
}: {
  title: string;
  note?: string;
  copy: ResultsCopy;
  data: ReactNode;
  children: ReactNode;
}) {
  return (
    <figure className="bg-card border-border flex w-full flex-col gap-5 rounded-lg border p-5 lg:p-7">
      <figcaption className="flex flex-col gap-1">
        <span className="text-foreground text-base font-bold lg:text-lg">
          {title}
        </span>
        <span className="text-muted-foreground text-xs">{copy.source}</span>
      </figcaption>
      {children}
      {note && (
        <p className="text-muted-foreground text-xs leading-relaxed">{note}</p>
      )}
      <details className="text-sm">
        <summary className="text-secondary cursor-pointer font-semibold underline underline-offset-4">
          {copy.showData}
        </summary>
        <div className="mt-3 overflow-x-auto">{data}</div>
      </details>
    </figure>
  );
}

function DataTable({ head, rows }: { head: string[]; rows: string[][] }) {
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
          <tr key={row[0]}>
            {row.map((cell, index) => (
              <td key={index} className="border-border border-b px-2 py-1.5">
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function CommonGroundChart({ copy }: { copy: ResultsCopy }) {
  return (
    <ChartCard
      title={copy.commonGround.chartTitle}
      copy={copy}
      data={
        <DataTable
          head={[copy.table.answer, copy.table.share]}
          rows={COMMON_GROUND.map((item) => [
            copy.commonGround.items[item.key],
            `${item.share}%`,
          ])}
        />
      }
    >
      <ul className="flex flex-col gap-4">
        {COMMON_GROUND.map((item) => (
          <li key={item.key} className="flex flex-col gap-1.5">
            <span className="text-foreground text-sm font-medium leading-snug">
              {copy.commonGround.items[item.key]}
            </span>
            <div className="flex items-center gap-3">
              <div className="bg-muted h-6 flex-1 rounded-sm">
                <div
                  title={`${copy.commonGround.items[item.key]}: ${item.share}%`}
                  className="bg-primary h-full rounded-r-[4px]"
                  style={{ width: `${item.share}%` }}
                />
              </div>
              <span className="font-display text-foreground w-12 text-right text-lg font-bold">
                {pct(item.share)}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </ChartCard>
  );
}

export function SharedGoalsChart({ copy }: { copy: ResultsCopy }) {
  return (
    <ChartCard
      title={copy.sharedGoals.chartTitle}
      note={copy.sharedGoals.chartNote}
      copy={copy}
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
      <ul className="flex flex-col gap-6">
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
                {(
                  [
                    ["bg-primary", goal.options[0], labels.a],
                    ["bg-secondary", goal.options[1], labels.b],
                  ] as const
                ).map(([tone, value, label]) => (
                  <span key={label} className="flex gap-1.5">
                    <span
                      className={`${tone} mt-1 size-2 shrink-0 rounded-sm`}
                    />
                    <span>
                      <strong className="tabular-nums">{value}%</strong> {label}
                    </span>
                  </span>
                ))}
              </div>
            </li>
          );
        })}
      </ul>
    </ChartCard>
  );
}
