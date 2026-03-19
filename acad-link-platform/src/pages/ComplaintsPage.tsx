import React, { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useData, ComplaintStatus } from "@/contexts/DataContext";
import { motion, AnimatePresence } from "framer-motion";
import { AppLayout } from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Search, Clock, AlertCircle, CheckCircle2, Send } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

const departments = ["IT", "Infrastructure", "Administration", "Academics", "Library", "Hostel", "Transport"];

const statusConfig: Record<ComplaintStatus, { label: string; icon: React.ElementType; className: string }> = {
  pending: { label: "Pending", icon: Clock, className: "bg-warning/10 text-warning border-warning/20" },
  "in-progress": { label: "In Progress", icon: AlertCircle, className: "bg-primary/10 text-primary border-primary/20" },
  resolved: { label: "Resolved", icon: CheckCircle2, className: "bg-success/10 text-success border-success/20" },
};

const ComplaintsPage = () => {
  const { user } = useAuth();
  const { complaints, addComplaint, addComplaintResponse } = useData();
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterDept, setFilterDept] = useState<string>("all");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [department, setDepartment] = useState("");
  const [selectedComplaint, setSelectedComplaint] = useState<string | null>(null);
  const [responseText, setResponseText] = useState("");

  const handleSubmit = () => {
    if (!title.trim() || !description.trim() || !department || !user) return;
    addComplaint(title, description, department, user.id, user.name, user.role);
    setTitle(""); setDescription(""); setDepartment(""); setDialogOpen(false);
  };

  const handleResponse = (complaintId: string) => {
    if (!responseText.trim() || !user) return;
    addComplaintResponse(complaintId, user.name, user.role, responseText);
    setResponseText("");
  };

  const filtered = complaints.filter(c => {
    if (filterStatus !== "all" && c.status !== filterStatus) return false;
    if (filterDept !== "all" && c.department !== filterDept) return false;
    if (search && !c.title.toLowerCase().includes(search.toLowerCase()) && !c.description.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-2xl font-bold">Complaints</motion.h1>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gradient-primary text-primary-foreground border-0 hover:opacity-90">
                <Plus className="h-4 w-4 mr-2" /> Raise Complaint
              </Button>
            </DialogTrigger>
            <DialogContent className="glass">
              <DialogHeader><DialogTitle>Raise a Complaint</DialogTitle></DialogHeader>
              <div className="space-y-4 pt-2">
                <div className="space-y-2">
                  <Label>Title</Label>
                  <Input value={title} onChange={e => setTitle(e.target.value)} placeholder="Brief summary of the issue" />
                </div>
                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Describe the issue in detail..." className="min-h-[100px]" />
                </div>
                <div className="space-y-2">
                  <Label>Department</Label>
                  <Select value={department} onValueChange={setDepartment}>
                    <SelectTrigger><SelectValue placeholder="Select department" /></SelectTrigger>
                    <SelectContent>
                      {departments.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <Button onClick={handleSubmit} className="w-full gradient-primary text-primary-foreground border-0">Submit Complaint</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Filters */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-4 flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search complaints..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9" />
          </div>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-[140px]"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="in-progress">In Progress</SelectItem>
              <SelectItem value="resolved">Resolved</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filterDept} onValueChange={setFilterDept}>
            <SelectTrigger className="w-[160px]"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Departments</SelectItem>
              {departments.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
            </SelectContent>
          </Select>
        </motion.div>

        {/* Complaint list */}
        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((c, i) => {
              const sc = statusConfig[c.status];
              const StatusIcon = sc.icon;
              const isExpanded = selectedComplaint === c.id;
              return (
                <motion.div
                  key={c.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="glass rounded-2xl overflow-hidden"
                >
                  <button onClick={() => setSelectedComplaint(isExpanded ? null : c.id)} className="w-full p-5 text-left">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                          <h3 className="font-semibold text-sm">{c.title}</h3>
                          <Badge variant="outline" className={`text-[10px] ${sc.className}`}>
                            <StatusIcon className="h-3 w-3 mr-1" />{sc.label}
                          </Badge>
                          <Badge variant="outline" className="text-[10px]">{c.department}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-2">{c.description}</p>
                        <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                          <span>By {c.authorName}</span>
                          <span>•</span>
                          <span>{formatDistanceToNow(c.createdAt, { addSuffix: true })}</span>
                          {c.assignedTo && <><span>•</span><span>Assigned to {c.assignedTo}</span></>}
                        </div>
                      </div>
                    </div>
                  </button>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="px-5 pb-5 space-y-3 border-t border-border/50 pt-4 overflow-hidden"
                      >
                        <p className="text-sm">{c.description}</p>
                        {c.responses.length > 0 && (
                          <div className="space-y-2">
                            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Responses</h4>
                            {c.responses.map(r => (
                              <div key={r.id} className="pl-3 border-l-2 border-primary/20">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-medium">{r.authorName}</span>
                                  <Badge variant="outline" className="text-[10px] capitalize">{r.authorRole}</Badge>
                                </div>
                                <p className="text-sm text-muted-foreground">{r.content}</p>
                              </div>
                            ))}
                          </div>
                        )}
                        {(user?.role === "teacher" || user?.role === "admin") && (
                          <div className="flex gap-2">
                            <Input
                              placeholder="Write a response..."
                              value={responseText}
                              onChange={e => setResponseText(e.target.value)}
                              onKeyDown={e => e.key === "Enter" && handleResponse(c.id)}
                              className="flex-1 h-9 text-sm"
                            />
                            <Button size="sm" variant="outline" onClick={() => handleResponse(c.id)} className="h-9">
                              <Send className="h-3 w-3" />
                            </Button>
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>
          {filtered.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">No complaints found</div>
          )}
        </div>
      </div>
    </AppLayout>
  );
};

export default ComplaintsPage;
