import Link from "next/link";
import { adminListDownloads } from "@/lib/data/downloads";
import { AdminPageHeader } from "@/components/admin/page-header";
import { LinkButton } from "@/components/admin/submit-button";
import { StatusBadge } from "@/components/admin/status-badge";
import { Table, Thead, Th, Tr, Td, EmptyState } from "@/components/admin/data-table";
import { ReorderButtons } from "@/components/admin/reorder-buttons";
import { DownloadIcon, PencilIcon, PlusIcon } from "@/lib/icons";
import { DeleteButton } from "./delete-button";
import { moveDownloadAction } from "./actions";

export default async function DownloadsListPage() {
  const items = await adminListDownloads();

  const byCategory = new Map<string, typeof items>();
  for (const item of items) {
    const list = byCategory.get(item.category) ?? [];
    list.push(item);
    byCategory.set(item.category, list);
  }

  return (
    <div>
      <AdminPageHeader
        title="Downloads"
        description="Grouped by category — use the arrows to reorder within a category."
        icon={<DownloadIcon className="h-5 w-5" />}
        action={
          <LinkButton href="/admin/downloads/new">
            <PlusIcon className="h-4 w-4" /> New download
          </LinkButton>
        }
      />

      <div className="space-y-8">
        {[...byCategory.entries()].map(([category, group]) => (
          <div key={category}>
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate">
              {category}
            </h2>
            <Table>
              <Thead>
                <tr>
                  <Th />
                  <Th>Title</Th>
                  <Th>Status</Th>
                  <Th />
                </tr>
              </Thead>
              <tbody>
                {group.map((item, i) => (
                  <Tr key={item.id}>
                    <Td className="w-8">
                      <ReorderButtons
                        label={item.title}
                        onMoveUp={moveDownloadAction.bind(null, item.id, item.category, "up")}
                        onMoveDown={moveDownloadAction.bind(null, item.id, item.category, "down")}
                        disableUp={i === 0}
                        disableDown={i === group.length - 1}
                      />
                    </Td>
                    <Td className="font-medium">{item.title}</Td>
                    <Td>
                      <StatusBadge tone={item.publishedAt ? "success" : "pending"}>
                        {item.publishedAt ? "Published" : "Draft"}
                      </StatusBadge>
                    </Td>
                    <Td className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/downloads/${item.id}/edit`}
                          aria-label={`Edit ${item.title}`}
                          className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-purple-600 hover:bg-purple-50"
                        >
                          <PencilIcon className="h-4 w-4" /> Edit
                        </Link>
                        <DeleteButton id={item.id} title={item.title} />
                      </div>
                    </Td>
                  </Tr>
                ))}
              </tbody>
            </Table>
          </div>
        ))}
      </div>

      {items.length === 0 && <EmptyState>No downloads yet.</EmptyState>}
    </div>
  );
}
