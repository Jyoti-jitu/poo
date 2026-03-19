import React, { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useData } from "@/contexts/DataContext";
import { motion, AnimatePresence } from "framer-motion";
import { AppLayout } from "@/components/AppLayout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Heart, MessageCircle, Send, ChevronDown, ChevronUp } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { formatDistanceToNow } from "date-fns";

const FeedPage = () => {
  const { user } = useAuth();
  const { posts, addPost, toggleLike, addComment } = useData();
  const [newPost, setNewPost] = useState("");
  const [expandedComments, setExpandedComments] = useState<Record<string, boolean>>({});
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});

  const handlePost = () => {
    if (!newPost.trim() || !user) return;
    addPost(newPost.trim(), user.name, user.role);
    setNewPost("");
  };

  const handleComment = (postId: string) => {
    const content = commentInputs[postId]?.trim();
    if (!content || !user) return;
    addComment(postId, user.name, content);
    setCommentInputs(prev => ({ ...prev, [postId]: "" }));
  };

  const roleBadgeClass = (role: string) => {
    switch (role) {
      case "admin": return "gradient-primary text-primary-foreground border-0";
      case "teacher": return "bg-accent/10 text-accent border-accent/20";
      default: return "bg-secondary text-secondary-foreground";
    }
  };

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-2xl font-bold">Feed</motion.h1>

        {/* New post */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-5">
          <Textarea
            placeholder="Share something with the campus..."
            value={newPost}
            onChange={e => setNewPost(e.target.value)}
            className="resize-none border-0 bg-transparent focus-visible:ring-0 p-0 min-h-[80px] text-base"
          />
          <div className="flex justify-end mt-3">
            <Button onClick={handlePost} disabled={!newPost.trim()} className="gradient-primary text-primary-foreground border-0 hover:opacity-90">
              <Send className="h-4 w-4 mr-2" /> Post
            </Button>
          </div>
        </motion.div>

        {/* Posts */}
        <AnimatePresence mode="popLayout">
          {posts.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-2xl p-5 space-y-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-bold text-sm shrink-0">
                  {post.authorName.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm">{post.authorName}</span>
                    <Badge variant="outline" className={`text-[10px] px-1.5 py-0 ${roleBadgeClass(post.authorRole)}`}>
                      {post.authorRole}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{formatDistanceToNow(post.timestamp, { addSuffix: true })}</p>
                </div>
              </div>

              <p className="text-sm leading-relaxed">{post.content}</p>

              <div className="flex items-center gap-4 pt-2 border-t border-border/50">
                <button onClick={() => toggleLike(post.id)} className={`flex items-center gap-1.5 text-sm transition-colors ${post.liked ? "text-destructive" : "text-muted-foreground hover:text-destructive"}`}>
                  <Heart className={`h-4 w-4 ${post.liked ? "fill-current" : ""}`} />
                  {post.likes}
                </button>
                <button
                  onClick={() => setExpandedComments(prev => ({ ...prev, [post.id]: !prev[post.id] }))}
                  className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  {post.comments.length}
                  {expandedComments[post.id] ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                </button>
              </div>

              {/* Comments */}
              <AnimatePresence>
                {expandedComments[post.id] && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-3 overflow-hidden"
                  >
                    {post.comments.map(c => (
                      <div key={c.id} className="flex gap-2 pl-4 border-l-2 border-primary/20">
                        <div>
                          <span className="text-sm font-medium">{c.authorName}</span>
                          <p className="text-sm text-muted-foreground">{c.content}</p>
                        </div>
                      </div>
                    ))}
                    <div className="flex gap-2">
                      <Input
                        placeholder="Write a comment..."
                        value={commentInputs[post.id] || ""}
                        onChange={e => setCommentInputs(prev => ({ ...prev, [post.id]: e.target.value }))}
                        onKeyDown={e => e.key === "Enter" && handleComment(post.id)}
                        className="flex-1 h-9 text-sm"
                      />
                      <Button size="sm" variant="outline" onClick={() => handleComment(post.id)} className="h-9">
                        <Send className="h-3 w-3" />
                      </Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </AppLayout>
  );
};

export default FeedPage;
