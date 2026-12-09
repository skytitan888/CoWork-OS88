import { useEffect } from "react";
import { useI18n } from "../../i18n";
import { X } from "lucide-react";
import { MCTaskDetail } from "./MCTaskDetail";
import { MCIssueDetail } from "./MCIssueDetail";
import type { MissionControlData } from "./useMissionControlData";

interface MCDetailPanelProps {
  onOpenTask?: (id: string) => void;
  data: MissionControlData;
}

export function MCDetailPanel({ data, onOpenTask }: MCDetailPanelProps) {
  const { detailPanel, setDetailPanel } = data;
  const { t } = useI18n();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDetailPanel(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [setDetailPanel]);

  if (!detailPanel) return null;

  const typeLabel =
    detailPanel.kind === "task"
      ? t("mc.detail.typeTask", "Task")
      : t("mc.detail.typeIssue", "Issue");

  return (
    <aside className="mc-v2-detail-panel">
      <div className="mc-v2-detail-header">
        <div className="mc-v2-detail-header-left">
          <span className="mc-v2-detail-type">{typeLabel}</span>
        </div>
        <button
          className="mc-v2-detail-close"
          onClick={() => setDetailPanel(null)}
          title={t("mc.detail.closeTitle", "Close (Esc)")}
        >
          <X size={14} />
        </button>
      </div>
      <div className="mc-v2-detail-body">
        {detailPanel.kind === "task" && (
          <MCTaskDetail data={data} taskId={detailPanel.taskId} onOpenTask={onOpenTask} />
        )}
        {detailPanel.kind === "issue" && (
          <MCIssueDetail data={data} issueId={detailPanel.issueId} />
        )}
      </div>
    </aside>
  );
}
