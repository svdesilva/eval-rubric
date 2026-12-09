# Eval rubric

> **This prototype grew into [celesta](https://github.com/svdesilva/celesta).** Versioned, weighted rubrics now lives in [`celesta.rubrics`](https://github.com/svdesilva/celesta/blob/main/src/celesta/rubrics.py), with tests, docs and a release. This repository is kept for reference and is no longer developed.

**Versioned rubrics** for offline evaluation of LLM / agent outputs—where “vibes” are not a strategy and **weights must sum to 1.0**.

This repo is a **contract** between PM, eng, and (when needed) policy/legal: what we measure, how we aggregate, and what we refuse to optimize away.

---

## Why YAML

- Diffable in PRs  
- Reviewable without running code  
- Easy to export to spreadsheets or eval harnesses later  

---

## Quickstart

```bash
npm install
npm run build
npx tsx src/validate.ts rubrics/support-reply.example.yaml
```

---

## Design rules (enforced by validator)

- `dimensions[].weight` **must sum to 1.0**  
- At least **two** dimensions  
- `scale.min < scale.max`  
- `aggregation` is explicit (`weighted_mean`, `min`, `harmonic_mean`)  

---

## Roadmap

- Export to CSV / BigQuery schema stubs.  
- Optional “human override” dimension with fixed weight cap.  

---

## License

MIT.
