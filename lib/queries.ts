import { prisma } from "@/lib/db";
import type { SearchFilters } from "@/lib/filters";
import { PAGE_SIZE } from "@/lib/filters";

export type OpportunityCard = {
  id: string;
  title: string;
  level: string;
  field: string;
  summary: string;
  eligibility: string;
  requirements: string;
  positions: string;
  fundingSummary: string;
  stipendAmount: string | null;
  stipendCurrency: string | null;
  funded: boolean;
  deadline: string | null;
  sourceUrl: string;
  universityName: string;
  universityCity: string;
  universityCountry: string;
  universityWebsite: string;
  departmentName: string;
  worldRank: number | null;
  professorName: string | null;
  professorEmail: string | null;
  professorInterests: string | null;
};

function buildWhere(filters: SearchFilters) {
  const where: Record<string, unknown> = { active: true };
  if (filters.level) where.level = filters.level;
  if (filters.field) where.field = filters.field;
  if (filters.country) where.university = { country: filters.country };
  if (filters.funded) where.funded = true;
  if (filters.openOnly) where.deadline = { gte: new Date() };
  if (filters.q) {
    const words = filters.q.toLowerCase().split(/\s+/).filter(Boolean);
    where.AND = words.map((word) => ({
      searchDocument: { contains: word },
    }));
  }
  return where;
}

export async function searchOpportunities(
  filters: SearchFilters & { pageSize?: number },
): Promise<{
  items: OpportunityCard[];
  total: number;
  pages: number;
}> {
  const where = buildWhere(filters);
  const pageSize = filters.pageSize ?? PAGE_SIZE;
  const [rows, total] = await Promise.all([
    prisma.opportunity.findMany({
      where,
      orderBy: [{ deadline: "asc" }, { createdAt: "desc" }],
      skip: (filters.page - 1) * pageSize,
      take: pageSize,
      include: {
        department: {
          include: {
            university: { include: { rankings: { orderBy: { year: "desc" }, take: 1 } } },
          },
        },
        professor: true,
      },
    }),
    prisma.opportunity.count({ where }),
  ]);

  return {
    items: rows.map(toCard),
    total,
    pages: Math.max(1, Math.ceil(total / pageSize)),
  };
}

export function toCard(row: {
  id: string;
  title: string;
  level: string;
  field: string;
  summary: string;
  eligibility: string;
  requirements: string;
  positions: string;
  fundingSummary: string;
  stipendAmount: unknown;
  stipendCurrency: string | null;
  funded: boolean;
  deadline: Date | null;
  sourceUrl: string;
  department: {
    name: string;
    university: {
      name: string;
      city: string;
      country: string;
      website: string | null;
      rankings: Array<{ worldRank: number }>;
    };
  };
  professor: { name: string; email: string; researchInterests: string } | null;
}): OpportunityCard {
  return {
    id: row.id,
    title: row.title,
    level: row.level,
    field: row.field,
    summary: row.summary,
    eligibility: row.eligibility,
    requirements: row.requirements,
    positions: row.positions,
    fundingSummary: row.fundingSummary,
    stipendAmount:
      row.stipendAmount == null ? null : String(row.stipendAmount),
    stipendCurrency: row.stipendCurrency,
    funded: row.funded,
    deadline: row.deadline ? row.deadline.toISOString().slice(0, 10) : null,
    sourceUrl: row.sourceUrl,
    universityName: row.department.university.name,
    universityCity: row.department.university.city,
    universityCountry: row.department.university.country,
    universityWebsite: row.department.university.website ?? "",
    departmentName: row.department.name,
    worldRank: row.department.university.rankings[0]?.worldRank ?? null,
    professorName: row.professor?.name ?? null,
    professorEmail: row.professor?.email ?? null,
    professorInterests: row.professor?.researchInterests ?? null,
  };
}

export async function getFacets(): Promise<{ fields: string[]; countries: string[] }> {
  const [fields, countries] = await Promise.all([
    prisma.opportunity.findMany({
      where: { active: true },
      select: { field: true },
      distinct: ["field"],
      orderBy: { field: "asc" },
    }),
    prisma.university.findMany({
      select: { country: true },
      distinct: ["country"],
      orderBy: { country: "asc" },
    }),
  ]);
  return {
    fields: fields.map((f) => f.field),
    countries: countries.map((c) => c.country),
  };
}

export async function getFavoriteIds(userId: string | null): Promise<Set<string>> {
  if (!userId) return new Set();
  const rows = await prisma.favorite.findMany({
    where: { userId },
    select: { opportunityId: true },
  });
  return new Set(rows.map((r) => r.opportunityId));
}

export async function getDashboardStats() {
  const now = new Date();
  const in30 = new Date(now.getTime() + 30 * 86_400_000);
  const [
    total,
    funded,
    universities,
    countries,
    closingSoonRows,
    recentRows,
  ] = await Promise.all([
    prisma.opportunity.count({ where: { active: true } }),
    prisma.opportunity.count({ where: { active: true, funded: true } }),
    prisma.university.count(),
    prisma.university.findMany({ select: { country: true }, distinct: ["country"] }),
    prisma.opportunity.findMany({
      where: { active: true, deadline: { gte: now, lte: in30 } },
      orderBy: { deadline: "asc" },
      take: 6,
      include: {
        department: {
          include: {
            university: { include: { rankings: { orderBy: { year: "desc" }, take: 1 } } },
          },
        },
      },
    }),
    prisma.opportunity.findMany({
      where: { active: true },
      orderBy: { lastVerifiedAt: "desc" },
      take: 6,
      include: {
        department: {
          include: {
            university: { include: { rankings: { orderBy: { year: "desc" }, take: 1 } } },
          },
        },
      },
    }),
  ]);
  return {
    total,
    funded,
    universities,
    countryCount: countries.length,
    closingSoon: closingSoonRows.map(toCard),
    recent: recentRows.map(toCard),
  };
}

export async function getFavorites(userId: string): Promise<OpportunityCard[]> {
  const rows = await prisma.favorite.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    include: {
      opportunity: {
        include: {
          department: {
            include: {
              university: { include: { rankings: { orderBy: { year: "desc" }, take: 1 } } },
            },
          },
          professor: true,
        },
      },
    },
  });
  return rows.map((r) => toCard(r.opportunity));
}
