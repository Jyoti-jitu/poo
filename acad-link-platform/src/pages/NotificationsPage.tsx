import React from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useData } from "@/contexts/DataContext";
import { motion } from "framer-motion";
import { AppLayout } from "@/components/AppLayout";
import { Bell, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatDistanceToNow } from "date-fns";

const NotificationsPage = () => {
  const { notifications, markNotificationRead } = useData();

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-2xl font-bold">Notifications</motion.h1>

        {notifications.length === 0 && (
          <div className="glass rounded-2xl p-12 text-center text-muted-foreground">No notifications yet.</div>
        )}

        <div className="space-y-2">
          {notifications.map((n, i) => (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04 }}
              className={`glass rounded-xl p-4 flex items-center gap-3 transition-all ${!n.read ? "border-l-2 border-l-primary" : "opacity-70"}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${!n.read ? "gradient-primary" : "bg-muted"}`}>
                <Bell className={`h-4 w-4 ${!n.read ? "text-primary-foreground" : "text-muted-foreground"}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm">{n.message}</p>
                <p className="text-xs text-muted-foreground">{formatDistanceToNow(n.timestamp, { addSuffix: true })}</p>
              </div>
              {!n.read && (
                <Button size="sm" variant="ghost" onClick={() => markNotificationRead(n.id)} className="shrink-0">
                  <Check className="h-4 w-4" />
                </Button>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
};

export default NotificationsPage;
