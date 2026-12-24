import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import ToolGenerateClient from "@/components/tools/ToolGenerateClient";
import ToolTransformClient from "@/components/tools/ToolTransformClient";
import { getTextTools } from "@/src/features/tools/registry";
import { supportedLocales } from "@/src/i18n/config";

type Params = Promise<{ locale: string; id: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return getTextTools().map((tool) => ({ id: tool.id }));
}

function findTool(id: string) {
  return getTextTools().find((tool) => tool.id === id);
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale, id } = await params;
  const tool = findTool(id);
  if (!tool) return {};

  return {
    title: tool.name,
    description: tool.title,
    alternates: {
      canonical: `/${locale}${tool.route}`,
      languages: Object.fromEntries(
        supportedLocales.map((l) => [l, `/${l}${tool.route}`])
      ),
    },
  };
}

// Opens any tool that has no page of its own.
export default async function ToolPage({ params }: { params: Params }) {
  const { locale, id } = await params;
  const tool = findTool(id);
  if (!tool) notFound();

  if (tool.route !== `/tools/${tool.id}`) {
    permanentRedirect(`/${locale}${tool.route}`);
  }

  const ToolClient = tool.requiresInput
    ? ToolTransformClient
    : ToolGenerateClient;

  return (
    <ToolClient toolId={tool.id} title={tool.name} description={tool.title} />
  );
}
