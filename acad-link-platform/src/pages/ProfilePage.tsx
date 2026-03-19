import React from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useData } from "@/contexts/DataContext";
import { motion } from "framer-motion";
import { AppLayout } from "@/components/AppLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { LogOut, Mail, Building2, FileText, MessageSquare } from "lucide-react";

const ProfilePage = () => {
  const { user, logout } = useAuth();
  const { posts, complaints } = useData();
  const navigate = useNavigate();

  if (!user) return null;

  const userPosts = posts.filter(p => p.authorName === user.name).length;
  const userComplaints = complaints.filter(c => c.authorName === user.name).length;

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-8 text-center">
          <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center text-primary-foreground text-2xl font-bold mx-auto mb-4">
            {user.name.charAt(0)}
          </div>
          <h1 className="text-xl font-bold">{user.name}</h1>
          <Badge variant="outline" className="mt-2 capitalize">{user.role}</Badge>
          <div className="flex items-center justify-center gap-4 mt-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1"><Mail className="h-3.5 w-3.5" />{user.email}</span>
            {user.department && <span className="flex items-center gap-1"><Building2 className="h-3.5 w-3.5" />{user.department}</span>}
          </div>
        </motion.div>

        <div className="grid grid-cols-2 gap-4">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass rounded-2xl p-5 text-center">
            <FileText className="h-5 w-5 mx-auto mb-2 text-primary" />
            <p className="text-2xl font-bold">{userPosts}</p>
            <p className="text-xs text-muted-foreground">Posts</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="glass rounded-2xl p-5 text-center">
            <MessageSquare className="h-5 w-5 mx-auto mb-2 text-accent" />
            <p className="text-2xl font-bold">{userComplaints}</p>
            <p className="text-xs text-muted-foreground">Complaints</p>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Button variant="outline" onClick={handleLogout} className="w-full">
            <LogOut className="h-4 w-4 mr-2" /> Sign Out
          </Button>
        </motion.div>
      </div>
    </AppLayout>
  );
};

export default ProfilePage;
