import { readFile } from "node:fs/promises";
import YAML from "yaml";
import { z } from "zod";

const dimensionSchema = z.object({
  id: z.string().min(1),
  weight: z.number().positive(),
  description: z.string().min(1),
});

const rubricSchema = z.object({
  version: z.literal(1),
  name: z.string().min(1),
  summary: z.string().min(1),
  scale: z.object({
    min: z.number().int(),
    max: z.number().int(),
  }),
  dimensions: z.array(dimensionSchema).min(2),
  aggregation: z.enum(["weighted_mean", "min", "harmonic_mean"]),
  notes: z.array(z.string()).optional(),
});

const main = async (): Promise<void> => {
  const path = process.argv[2] ?? "rubrics/support-reply.example.yaml";
  const raw = await readFile(path, "utf8");
  const parsed: unknown = YAML.parse(raw);
  const result = rubricSchema.safeParse(parsed);
  if (!result.success) {
    console.error(result.error.flatten());
    process.exitCode = 1;
    return;
  }

  const weightSum = result.data.dimensions.reduce((s, d) => s + d.weight, 0);
  if (Math.abs(weightSum - 1) > 1e-6) {
    console.error(`Weights must sum to 1.0 (got ${weightSum.toFixed(4)})`);
    process.exitCode = 1;
    return;
  }

  if (!(result.data.scale.min < result.data.scale.max)) {
    console.error("scale.min must be < scale.max");
    process.exitCode = 1;
    return;
  }

  console.log(
    `OK — rubric '${result.data.name}' (${result.data.dimensions.length} dimensions, ${result.data.aggregation}).`,
  );
};

await main();
