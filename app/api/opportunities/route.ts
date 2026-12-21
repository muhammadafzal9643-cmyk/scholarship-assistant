import { NextRequest } from "next/server";
import { filtersFromRequest } from "@/lib/filters";
import { searchOpportunities } from "@/lib/queries";

export const dynamic = "force-dynamic";

const CSV_COLUMNS = [
  "title",
  "level",
  "field",
  "university",
  "country",
  "department",
  "professor",
  "professorEmail",
  "researchInterests",
  "worldRank",
  "deadline",
  "funding",
  "stipendAmount",
  "stipendCurrency",
  "positions",
  "eligibility",
  "requirements",
  "sourceUrl",
] as const;

function csvCell(value: string | number | null): string {
  const raw = value == null ? "" : String(value);
  return `"${raw.replace(/"/g, '""')}"`;
}

export async function GET(request: NextRequest) {
  const filters = filtersFromRequest(request.nextUrl);
  const format = request.nextUrl.searchParams.get("format") ?? "json";

  if (format === "csv") {
    const { items } = await searchOpportunities({ ...filters, page: 1, pageSize: 1000 });
    const lines = [CSV_COLUMNS.join(",")];
    for (const opp of items) {
      lines.push(
        [
          opp.title,
          opp.level,
          opp.field,
          opp.universityName,
          opp.universityCountry,
          opp.departmentName,
          opp.professorName,
          opp.professorEmail,
          opp.professorInterests,
          opp.worldRank,
          opp.deadline,
          opp.fundingSummary,
          opp.stipendAmount,
          opp.stipendCurrency,
          opp.positions,
          opp.eligibility,
          opp.requirements,
          opp.sourceUrl,
        ]
          .map(csvCell)
          .join(","),
      );
    }
    return new Response("\uFEFF" + lines.join("\n"), {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="opportunities.csv"',
      },
    });
  }

  const { items, total, pages } = await searchOpportunities(filters);
  return Response.json({ total, pages, items });
}
