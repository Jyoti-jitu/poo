import React from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useData, ComplaintStatus } from "@/contexts/DataContext";
import { motion } from "framer-motion";
import { AppLayout } from "@/components/AppLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Users, AlertTriangle, CheckCircle2, Clock, TrendingUp } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

const DashboardPage = () => {
  const { user } = useAuth();
  const { complaints, updateComplaintStatus, assignComplaint } = useData();

  const stats = [
    { label: "Total Complaints", value: complaints.length, icon: AlertTriangle, color: "text-foreground" },
    { label: "Pending", value: complaints.filter(c => c.status === "pending").length, icon: Clock, color: "text-warning" },
    { label: "In Progress", value: complaints.filter(c => c.status === "in-progress").length, icon: TrendingUp, color: "text-primary" },
    { label: "Resolved", value: complaints.filter(c => c.status === "resolved").length, icon: CheckCircle2, color: "text-success" },
  ];

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto space-y-6">
        <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-2xl font-bold">Admin Dashboard</motion.h1>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="glass rounded-2xl p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-muted-foreground font-medium">{s.label}</span>
                <s.icon className={`h-4 w-4 ${s.color}`} />
              </div>
              <p className="text-2xl font-bold">{s.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Complaints management table */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass rounded-2xl overflow-hidden">
          <div className="p-5 border-b border-border/50">
            <h2 className="font-semibold">Manage Complaints</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/50">
                  <th className="text-left p-4 font-medium text-muted-foreground">Title</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">By</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Dept</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Status</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Assigned</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Created</th>
                </tr>
              </thead>
              <tbody>
                {complaints.map(c => (
                  <tr key={c.id} className="border-b border-border/30 hover:bg-muted/30 transition-colors">
                    <td className="p-4 font-medium max-w-[200px] truncate">{c.title}</td>
                    <td className="p-4 text-muted-foreground">{c.authorName}</td>
                    <td className="p-4"><Badge variant="outline" className="text-[10px]">{c.department}</Badge></td>
                    <td className="p-4">
                      <Select value={c.status} onValueChange={(v) => updateComplaintStatus(c.id, v as ComplaintStatus)}>
                        <SelectTrigger className="h-8 w-[130px] text-xs"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pending">Pending</SelectItem>
                          <SelectItem value="in-progress">In Progress</SelectItem>
                          <SelectItem value="resolved">Resolved</SelectItem>
                        </SelectContent>
                      </Select>
                    </td>
                    <td className="p-4">
                      <Input
                        placeholder="Assign to..."
                        defaultValue={c.assignedTo || ""}
                        onBlur={e => e.target.value && assignComplaint(c.id, e.target.value)}
                        className="h-8 w-[140px] text-xs"
                      />
                    </td>
                    <td className="p-4 text-xs text-muted-foreground">{formatDistanceToNow(c.createdAt, { addSuffix: true })}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </AppLayout>
  );
};

export default DashboardPage;
