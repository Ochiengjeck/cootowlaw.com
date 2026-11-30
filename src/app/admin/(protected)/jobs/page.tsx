import Link from "next/link";
import { adminListJobPostings } from "@/lib/data/job-postings";
import { AdminPageHeader } from "@/components/admin/page-header";
import { LinkButton } from "@/components/admin/submit-button";
import { StatusBadge } from "@/components/admin/status-badge";
import { Table, Thead, Th, Tr, Td, EmptyState } from "@/components/admin/data-table";
import { ReorderButtons } from "@/components/admin/reorder-buttons";
import { BriefcaseIcon, PencilIcon, PlusIcon } from "@/lib/icons";
import { DeleteButton } from "./delete-button";
import { moveJobPostingAction } from "./actions";

export default async function JobPostingsListPage() {
  const items = await adminListJobPostings();

  return (
    <div>
      <AdminPageHeader
        title="Job Postings"
        icon={<BriefcaseIcon className="h-5 w-5" />}
        action={
          <LinkButton href="/admin/jobs/new">
            <PlusIcon className="h-4 w-4" /> New posting
          </LinkButton>
        }
      />

      <Table>
        <Thead>
          <tr>
            <Th />
            <Th>Title</Th>
            <Th>Location</Th>
            <Th>Status</Th>
            <Th />
          </tr>
        </Thead>
        <tbody>
          {items.map((item, i) => (
            <Tr key={item.id}>
              <Td className="w-8">
                <ReorderButtons
                  label={item.title}
                  onMoveUp={moveJobPostingAction.bind(null, item.id, "up")}
                  onMoveDown={moveJobPostingAction.bind(null, item.id, "down")}
                  disableUp={i === 0}
                  disableDown={i === items.length - 1}
                />
              </Td>
              <Td className="font-medium">{item.title}</Td>
              <Td className="text-slate">{item.location}</Td>
              <Td>
                <StatusBadge tone={item.isOpen ? "success" : "neutral"}>
                  {item.isOpen ? "Open" : "Closed"}
                </StatusBadge>
              </Td>
              <Td className="text-right">
                <div className="flex items-center justify-end gap-2">
                  <Link
                    href={`/admin/jobs/${item.id}/edit`}
                    aria-label={`Edit ${item.title}`}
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
      {items.length === 0 && <EmptyState>No job postings yet.</EmptyState>}
    </div>
  );
}
