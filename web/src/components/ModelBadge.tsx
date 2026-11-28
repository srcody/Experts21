const LABEL: Record<string, string> = { opus: "Opus", sonnet: "Sonnet", haiku: "Haiku" };

export function ModelBadge({ model }: { model: string }) {
  return <span className={`badge badge-${model}`} title={`Brain: ${model}`}>{LABEL[model] ?? model}</span>;
}
