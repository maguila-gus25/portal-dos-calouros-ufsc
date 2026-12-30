import { CheckCircle2 } from "lucide-react";
import type { SectionBlock } from "@/lib/content";
import { checklistPhases, passoId } from "@/lib/checklist";
import { linkifyContacts } from "./contactUtils";
import { ProseBlock, ProseBlockGroup } from "./ProseBlocks";

type ListBlock = Extract<SectionBlock, { type: "list" }>;

/**
 * Dedicated UI for the "Checklist da primeira semana" section.
 * H2 headings become phase labels; unordered task-list items (`- [ ] …`) become
 * visual check cards. Non-task list items and any other blocks fall back to ProseBlocks.
 */
export function ChecklistSection({ blocks }: { blocks: SectionBlock[] }) {
  const phases = checklistPhases(blocks);

  return (
    <div className="space-y-8">
      {phases.map((phase, pi) => (
        <section key={pi} aria-labelledby={phase.heading ? `cl-phase-${pi}` : undefined}>
          {phase.heading && (
            <h2
              id={`cl-phase-${pi}`}
              className="mb-3 text-2xl font-extrabold leading-tight tracking-tight"
              dangerouslySetInnerHTML={{ __html: phase.heading.html }}
            />
          )}

          <PhaseBody blocks={phase.body} fase={pi} />
        </section>
      ))}
    </div>
  );
}

function PhaseBody({ blocks, fase }: { blocks: SectionBlock[]; fase: number }) {
  if (blocks.length === 0) return null;

  return (
    <div className="space-y-3">
      {blocks.map((block, i) => {
        if (block.type === "list" && !block.ordered) {
          // Split items: task-list items get card treatment, the rest stay as prose
          const allTaskItems = block.items.every((item) => item.task);
          if (allTaskItems) {
            return <TaskCardList key={i} list={block as ListBlock} fase={fase} />;
          }
          // Mixed list or plain bullet list: full block as prose
          return (
            <ProseBlockGroup key={i} blocks={[block]} />
          );
        }
        // For heading blocks inside a phase body (shouldn't normally appear but be safe)
        if (block.type === "heading" || block.type === "paragraph" || block.type === "blockquote" || block.type === "hr") {
          return (
            <div key={i} className="card p-4 sm:p-5">
              <div className="prose-content">
                <ProseBlock block={block} />
              </div>
            </div>
          );
        }
        return <ProseBlockGroup key={i} blocks={[block]} />;
      })}
    </div>
  );
}

function TaskCardList({ list, fase }: { list: ListBlock; fase: number }) {
  return (
    <ul className="space-y-2">
      {list.items.map((item, i) => {
        const cleanHtml = linkifyContacts(item.html);
        return (
          <li key={i} id={passoId(fase, i)} className="card flex items-start gap-3 p-4 target:border-2 target:border-primary">
            <CheckCircle2
              size={20}
              className="flex-shrink-0 text-primary mt-0.5"
              aria-hidden
            />
            <div
              className="flex-1 text-foreground leading-relaxed [&_a]:text-primary-link [&_a]:underline [&_strong]:font-semibold [&_code]:bg-muted [&_code]:px-1 [&_code]:rounded [&_code]:text-xs [&_code]:font-mono"
              dangerouslySetInnerHTML={{ __html: cleanHtml }}
            />
          </li>
        );
      })}
    </ul>
  );
}
