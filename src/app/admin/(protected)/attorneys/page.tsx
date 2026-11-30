import Link from "next/link";
import { adminListAttorneys } from "@/lib/data/attorneys";
import { AdminPageHeader } from "@/components/admin/page-header";
import { LinkButton } from "@/components/admin/submit-button";
import { StatusBadge } from "@/components/admin/status-badge";
import { Table, Thead, Th, Tr, Td, EmptyState } from "@/components/admin/data-table";
import { ReorderButtons } from "@/components/admin/reorder-buttons";
import { PeopleIcon, PencilIcon, PlusIcon } from "@/lib/icons";
import { DeleteButton } from "./delete-button";
import { moveAttorneyAction } from "./actions";
import type { AttorneyTier } from "@/lib/db/schema";

const TIER_SECTIONS: { tier: AttorneyTier; label: string }[] = [
  { tier: "partner", label: "Partners" },
  { tier: "associate", label: "Associates" },
  { tier: "staff", label: "Staff" },
];

export default async function AttorneysListPage() {
  const items = await adminListAttorneys();

  return (
    <div>
      <AdminPageHeader
        title="People"
        description="Grouped by tier — use the arrows to reorder within a tier."
        icon={<PeopleIcon className="h-5 w-5" />}
        action={
          <LinkButton href="/admin/attorneys/new">
            <PlusIcon className="h-4 w-4" /> New person
          </LinkButton>
        }
      />

      <div className="space-y-8">
        {TIER_SECTIONS.map((section) => {
          const people = items.filter((a) => a.tier === section.tier);
          if (people.length === 0) return null;

          return (
            <div key={section.tier}>
              <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate">
                {section.label}
              </h2>
              <Table>
                <Thead>
                  <tr>
                    <Th />
                    <Th>Name</Th>
                    <Th>Title</Th>
                    <Th>Status</Th>
                    <Th />
                  </tr>
                </Thead>
                <tbody>
                  {people.map((item, i) => (
                    <Tr key={item.id}>
                      <Td className="w-8">
                        <ReorderButtons
                          label={item.name}
                          onMoveUp={moveAttorneyAction.bind(null, item.id, item.tier, "up")}
                          onMoveDown={moveAttorneyAction.bind(null, item.id, item.tier, "down")}
                          disableUp={i === 0}
                          disableDown={i === people.length - 1}
                        />
                      </Td>
                      <Td className="font-medium">{item.name}</Td>
                      <Td className="text-slate">{item.title}</Td>
                      <Td>
                        <StatusBadge tone={item.isActive ? "success" : "neutral"}>
                          {item.isActive ? "Active" : "Inactive"}
                        </StatusBadge>
                      </Td>
                      <Td className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            href={`/admin/attorneys/${item.id}/edit`}
                            aria-label={`Edit ${item.name}`}
                            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-purple-600 hover:bg-purple-50"
                          >
                            <PencilIcon className="h-4 w-4" /> Edit
                          </Link>
                          <DeleteButton id={item.id} slug={item.slug} />
                        </div>
                      </Td>
                    </Tr>
                  ))}
                </tbody>
              </Table>
            </div>
          );
        })}
      </div>

      {items.length === 0 && <EmptyState>No people yet.</EmptyState>}
    </div>
  );
}
