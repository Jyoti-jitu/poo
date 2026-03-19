import React, { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useData } from "@/contexts/DataContext";
import { motion } from "framer-motion";
import { AppLayout } from "@/components/AppLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Clock, AlertCircle, CheckCircle2 } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

const statusConfig = {
  pending: { label: "Pending", icon: Clock, className: "bg-warning/10 text-warning border-warning/20" },
  "in-progress": { label: "In Progress", icon: AlertCircle, className: "bg-primary/10 text-primary border-primary/20" },
  resolved: { label: "Resolved", icon: CheckCircle2, className: "bg-success/10 text-success border-success/20" },
};

const AssignedPage = () => {
  const { user } = useAuth();
  const { complaints, addComplaintResponse, updateComplaintStatus } = useData();
  const [responseTexts, setResponseTexts] = useState<Record<string, string>>({});

  const assigned = complaints.filter(c => c.assignedTo === user?.name);

  const handleResponse = (complaintId: string) => {
    const content = responseTexts[complaintId]?.trim();
    if (!content || !user) return;
    addComplaintResponse(complaintId, user.name, user.role, content);
    setResponseTexts(prev => ({ ...prev, [complaintId]: "" }));
  };

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-2xl font-bold">Assigned Complaints</motion.h1>

        {assigned.length === 0 && (
          <div className="glass rounded-2xl p-12 text-center text-muted-foreground">
            No complaints assigned to you yet.
          </div>
        )}

        {assigned.map((c, i) => {
          const sc = statusConfig[c.status];
          const StatusIcon = sc.icon;
          return (
            <motion.div key={c.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="glass rounded-2xl p-5 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <h3 className="font-semibold">{c.title}</h3>
                    <Badge variant="outline" className={`text-[10px] ${sc.className}`}><StatusIcon className="h-3 w-3 mr-1" />{sc.label}</Badge>
                    <Badge variant="outline" className="text-[10px]">{c.department}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{c.description}</p>
                  <p className="text-xs text-muted-foreground mt-2">By {c.authorName} • {formatDistanceToNow(c.createdAt, { addSuffix: true })}</p>
                </div>
                {c.status !== "resolved" && (
                  <Button size="sm" variant="outline" onClick={() => updateComplaintStatus(c.id, "resolved")} className="shrink-0 text-xs">
                    <CheckCircle2 className="h-3 w-3 mr-1" /> Resolve
                  </Button>
                )}
              </div>

              {c.responses.length > 0 && (
                <div className="space-y-2 pt-3 border-t border-border/50">
                  {c.responses.map(r => (
                    <div key={r.id} className="pl-3 border-l-2 border-primary/20">
                      <span className="text-sm font-medium">{r.authorName}</span>
                      <p className="text-sm text-muted-foreground">{r.content}</p>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex gap-2">
                <Input
                  placeholder="Write a response..."
                  value={responseTexts[c.id] || ""}
                  onChange={e => setResponseTexts(prev => ({ ...prev, [c.id]: e.target.value }))}
                  onKeyDown={e => e.key === "Enter" && handleResponse(c.id)}
                  className="flex-1 h-9 text-sm"
                />
                <Button size="sm" variant="outline" onClick={() => handleResponse(c.id)} className="h-9">
                  <Send className="h-3 w-3" />
                </Button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </AppLayout>
  );
};

export default AssignedPage;
