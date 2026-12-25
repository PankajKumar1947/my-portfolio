"use client";

import { useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Popover } from "radix-ui";
import { Button } from "@/components/ui/button";
import { ProjectGrid } from "../../_components/project-grid";
import { FilterGroup } from "./filter-group";
import type { IProject } from "@/types/project.types";

function matchesAny(selected: string[], values: string[]) {
  return !selected.length || selected.some((value) => values.includes(value));
}

export function ProjectListWithFilter({ projects }: { projects: IProject[] }) {
  const [query, setQuery] = useState("");
  const [types, setTypes] = useState<string[]>([]);
  const [tags, setTags] = useState<string[]>([]);
  const allTypes = [...new Set(projects.flatMap((p) => p.appTypes))];
  const allTags = [...new Set(projects.flatMap((p) => p.tags))].sort((a, b) =>
    a.localeCompare(b),
  );
  const terms = query.trim().toLowerCase().split(/\s+/);
  const filtered = projects.filter((project) => {
    const text = [
      project.title,
      project.description,
      ...project.tags,
      ...project.appTypes,
    ]
      .join(" ")
      .toLowerCase();
    return (
      terms.every((term) => text.includes(term)) &&
      matchesAny(types, project.appTypes) &&
      matchesAny(tags, project.tags)
    );
  });
  const count = types.length + tags.length;
  function clearFilters() {
    setTypes([]);
    setTags([]);
  }

  return (
    <div className="space-y-10">
      <div className="mx-auto max-w-2xl">
        <div className="flex gap-2.5">
          <label className="flex h-12 min-w-0 flex-1 items-center gap-3 rounded-xl border border-input bg-card px-4 focus-within:ring-2 focus-within:ring-ring/50">
            <Search className="shrink-0 text-muted-foreground" size={18} />
            <input
              type="search"
              aria-label="Search projects"
              placeholder="Search projects…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="min-w-0 flex-1 outline-none placeholder:text-muted-foreground"
            />
          </label>
          <Popover.Root>
            <Popover.Trigger className="flex h-12 cursor-pointer items-center gap-2 rounded-xl bg-foreground px-3.5 text-sm font-medium text-background hover:opacity-90 sm:px-5">
              <SlidersHorizontal size={17} /> Filters
              {count > 0 && (
                <span className="grid size-5 place-items-center rounded-full bg-background text-xs text-foreground">
                  {count}
                </span>
              )}
            </Popover.Trigger>
            <Popover.Portal>
              <Popover.Content
                aria-label="Project filters"
                align="end"
                sideOffset={10}
                collisionPadding={12}
                className="z-50 flex max-h-(--radix-popover-content-available-height) w-[min(360px,calc(100vw-24px))] flex-col overflow-hidden rounded-2xl border bg-card text-sm shadow-xl"
              >
                <div className="flex items-center justify-between border-b px-5 py-3">
                  <h2 className="text-base font-semibold">Filters</h2>
                  <Popover.Close
                    aria-label="Close filters"
                    className="cursor-pointer rounded-md p-1 hover:bg-muted"
                  >
                    <X size={18} />
                  </Popover.Close>
                </div>
                <div className="space-y-5 overflow-y-auto overscroll-contain p-4">
                  <FilterGroup
                    label="App type"
                    options={allTypes}
                    selected={types}
                    onChange={setTypes}
                  />
                  <FilterGroup
                    label="Tech stack"
                    options={allTags}
                    selected={tags}
                    onChange={setTags}
                  />
                </div>
                <div className="flex items-center justify-between border-t p-4">
                  <button
                    type="button"
                    disabled={!count}
                    onClick={clearFilters}
                    className="cursor-pointer text-primary disabled:cursor-default disabled:text-muted-foreground"
                  >
                    Clear filters
                  </button>
                  <Popover.Close asChild>
                    <Button variant="brand">
                      Show {filtered.length}{" "}
                      {filtered.length === 1 ? "project" : "projects"}
                    </Button>
                  </Popover.Close>
                </div>
              </Popover.Content>
            </Popover.Portal>
          </Popover.Root>
        </div>
        {count > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {[...types, ...tags].map((value, index) => (
              <button
                key={index + value}
                type="button"
                aria-label={`Remove ${value}`}
                className="flex cursor-pointer items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-sm text-secondary-foreground hover:underline"
                onClick={() =>
                  index < types.length
                    ? setTypes(types.filter((t) => t !== value))
                    : setTags(tags.filter((t) => t !== value))
                }
              >
                {value}
                <X size={14} />
              </button>
            ))}
          </div>
        )}
      </div>
      <div aria-live="polite">
        {filtered.length ? (
          <ProjectGrid projects={filtered} />
        ) : (
          <div className="py-12 text-center">
            <p className="text-lg font-medium">No matching projects</p>
            <button
              type="button"
              className="mt-3 cursor-pointer text-sm text-primary hover:underline"
              onClick={() => {
                setQuery("");
                clearFilters();
              }}
            >
              Clear search and filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
