"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useI18n } from "@/components/i18n/I18nProvider";
import {
  getDropdownMenuNames,
  getDropdownToolsByMenu,
  getToolGroupAnchor,
} from "@/src/features/tools/registry";

const groupLabelKeys: Record<string, string> = {
  "Change Case": "nav.changeCase",
  Edit: "nav.edit",
  Generate: "nav.generate",
};

const groups = getDropdownMenuNames().map((menuName) => ({
  menuName,
  tools: getDropdownToolsByMenu(menuName).map((tool) => ({
    id: tool.id,
    name: tool.name,
    title: tool.title,
    route: tool.route,
    searchText: [tool.name, tool.title, tool.id, ...(tool.keywords ?? [])]
      .join(" ")
      .toLowerCase(),
  })),
}));

export default function ToolList() {
  const { locale, t } = useI18n();
  const [query, setQuery] = useState("");

  const visibleGroups = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return groups
      .map((group) => ({
        ...group,
        tools: group.tools.filter((tool) =>
          words.every((word) => tool.searchText.includes(word))
        ),
      }))
      .filter((group) => group.tools.length > 0);
  }, [query]);

  return (
    <section aria-labelledby="all-tools" className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="all-tools">{t("tools.all", "All tools")}</h2>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label={t("tools.search", "Search tools")}
          placeholder={t("tools.search", "Search tools")}
          className="tbo-surface-soft w-full rounded-md px-3 py-2 text-base text-slate-900 placeholder:text-slate-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 dark:text-tbo-text dark:placeholder:text-tbo-muted sm:w-72 sm:text-sm"
        />
      </div>

      <p
        role="status"
        className="text-sm text-slate-600 empty:hidden dark:text-tbo-muted"
      >
        {visibleGroups.length === 0 &&
          t("tools.none", "No tool matches your search.")}
      </p>

      {visibleGroups.map(({ menuName, tools }) => (
        <div
          key={menuName}
          id={getToolGroupAnchor(menuName)}
          className="scroll-mt-4 space-y-3"
        >
          <h3>{t(groupLabelKeys[menuName] ?? "", menuName)}</h3>
          <ul className="grid list-none grid-cols-2 gap-3 pl-0 sm:grid-cols-3 md:grid-cols-4">
            {tools.map((tool) => (
              <li key={tool.id}>
                <Link
                  href={`/${locale}${tool.route}`}
                  prefetch={false}
                  title={tool.title}
                  className="tbo-btn h-full w-full px-3 text-slate-900 hover:no-underline dark:text-tbo-text"
                >
                  {tool.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
