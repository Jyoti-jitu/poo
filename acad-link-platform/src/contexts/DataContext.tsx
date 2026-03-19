import React, { createContext, useContext, useState, ReactNode } from "react";
import { UserRole } from "./AuthContext";

export interface Post {
  id: string;
  authorName: string;
  authorRole: UserRole;
  authorAvatar?: string;
  content: string;
  timestamp: Date;
  likes: number;
  liked: boolean;
  comments: Comment[];
}

export interface Comment {
  id: string;
  authorName: string;
  content: string;
  timestamp: Date;
}

export type ComplaintStatus = "pending" | "in-progress" | "resolved";

export interface Complaint {
  id: string;
  title: string;
  description: string;
  department: string;
  status: ComplaintStatus;
  authorId: string;
  authorName: string;
  authorRole: UserRole;
  assignedTo?: string;
  createdAt: Date;
  updatedAt: Date;
  responses: ComplaintResponse[];
}

export interface ComplaintResponse {
  id: string;
  authorName: string;
  authorRole: UserRole;
  content: string;
  timestamp: Date;
}

export interface Notification {
  id: string;
  message: string;
  read: boolean;
  timestamp: Date;
  link?: string;
}

interface DataContextType {
  posts: Post[];
  addPost: (content: string, authorName: string, authorRole: UserRole) => void;
  toggleLike: (postId: string) => void;
  addComment: (postId: string, authorName: string, content: string) => void;
  complaints: Complaint[];
  addComplaint: (title: string, description: string, department: string, authorId: string, authorName: string, authorRole: UserRole) => void;
  updateComplaintStatus: (id: string, status: ComplaintStatus) => void;
  assignComplaint: (id: string, assignedTo: string) => void;
  addComplaintResponse: (complaintId: string, authorName: string, authorRole: UserRole, content: string) => void;
  notifications: Notification[];
  markNotificationRead: (id: string) => void;
  unreadCount: number;
}

const DataContext = createContext<DataContextType | null>(null);

const initialPosts: Post[] = [
  {
    id: "p1", authorName: "Alex Johnson", authorRole: "student", content: "Just finished the hackathon project! 🎉 Our team built a campus navigation app using AR. So proud of what we accomplished this weekend.", timestamp: new Date(Date.now() - 3600000), likes: 12, liked: false, comments: [
      { id: "c1", authorName: "Dr. Sarah Chen", content: "Great work! Would love to see a demo.", timestamp: new Date(Date.now() - 1800000) }
    ]
  },
  {
    id: "p2", authorName: "Dr. Sarah Chen", authorRole: "teacher", content: "Reminder: The deadline for CS301 project submissions has been extended to Friday. Please make sure to upload your code to the portal.", timestamp: new Date(Date.now() - 7200000), likes: 8, liked: false, comments: []
  },
  {
    id: "p3", authorName: "Admin User", authorRole: "admin", content: "📢 Campus maintenance scheduled for this Saturday. Library and Lab Block B will be closed from 8 AM to 2 PM. Plan accordingly.", timestamp: new Date(Date.now() - 86400000), likes: 5, liked: false, comments: []
  },
];

const initialComplaints: Complaint[] = [
  {
    id: "comp1", title: "WiFi connectivity issues in Block A", description: "The WiFi in Block A has been consistently dropping since last week. Multiple students are affected and unable to attend online lectures.", department: "IT", status: "in-progress", authorId: "1", authorName: "Alex Johnson", authorRole: "student", assignedTo: "Dr. Sarah Chen", createdAt: new Date(Date.now() - 172800000), updatedAt: new Date(Date.now() - 86400000), responses: [
      { id: "r1", authorName: "Dr. Sarah Chen", authorRole: "teacher", content: "I've escalated this to the IT team. They're working on replacing the router.", timestamp: new Date(Date.now() - 86400000) }
    ]
  },
  {
    id: "comp2", title: "Broken projector in Room 204", description: "The projector in Room 204 has not been working for two days. This is affecting scheduled presentations.", department: "Infrastructure", status: "pending", authorId: "2", authorName: "Dr. Sarah Chen", authorRole: "teacher", createdAt: new Date(Date.now() - 86400000), updatedAt: new Date(Date.now() - 86400000), responses: []
  },
  {
    id: "comp3", title: "Canteen hygiene concerns", description: "Several students have reported hygiene issues in the main canteen. The food preparation area needs inspection.", department: "Administration", status: "resolved", authorId: "1", authorName: "Alex Johnson", authorRole: "student", createdAt: new Date(Date.now() - 604800000), updatedAt: new Date(Date.now() - 259200000), responses: [
      { id: "r2", authorName: "Admin User", authorRole: "admin", content: "Inspection completed. Corrective measures have been implemented.", timestamp: new Date(Date.now() - 259200000) }
    ]
  },
];

export function DataProvider({ children }: { children: ReactNode }) {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [complaints, setComplaints] = useState<Complaint[]>(initialComplaints);
  const [notifications, setNotifications] = useState<Notification[]>([
    { id: "n1", message: "Your complaint about WiFi has been updated to 'In Progress'", read: false, timestamp: new Date(Date.now() - 86400000) },
    { id: "n2", message: "Dr. Sarah Chen responded to your complaint", read: false, timestamp: new Date(Date.now() - 86400000) },
    { id: "n3", message: "New campus announcement posted", read: true, timestamp: new Date(Date.now() - 172800000) },
  ]);

  const addPost = (content: string, authorName: string, authorRole: UserRole) => {
    setPosts(prev => [{ id: `p${Date.now()}`, authorName, authorRole, content, timestamp: new Date(), likes: 0, liked: false, comments: [] }, ...prev]);
  };

  const toggleLike = (postId: string) => {
    setPosts(prev => prev.map(p => p.id === postId ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 } : p));
  };

  const addComment = (postId: string, authorName: string, content: string) => {
    setPosts(prev => prev.map(p => p.id === postId ? { ...p, comments: [...p.comments, { id: `c${Date.now()}`, authorName, content, timestamp: new Date() }] } : p));
  };

  const addComplaint = (title: string, description: string, department: string, authorId: string, authorName: string, authorRole: UserRole) => {
    const now = new Date();
    setComplaints(prev => [{ id: `comp${Date.now()}`, title, description, department, status: "pending", authorId, authorName, authorRole, createdAt: now, updatedAt: now, responses: [] }, ...prev]);
    setNotifications(prev => [{ id: `n${Date.now()}`, message: `New complaint raised: ${title}`, read: false, timestamp: now }, ...prev]);
  };

  const updateComplaintStatus = (id: string, status: ComplaintStatus) => {
    setComplaints(prev => prev.map(c => c.id === id ? { ...c, status, updatedAt: new Date() } : c));
    const complaint = complaints.find(c => c.id === id);
    if (complaint) {
      setNotifications(prev => [{ id: `n${Date.now()}`, message: `Complaint "${complaint.title}" status updated to ${status}`, read: false, timestamp: new Date() }, ...prev]);
    }
  };

  const assignComplaint = (id: string, assignedTo: string) => {
    setComplaints(prev => prev.map(c => c.id === id ? { ...c, assignedTo, updatedAt: new Date() } : c));
  };

  const addComplaintResponse = (complaintId: string, authorName: string, authorRole: UserRole, content: string) => {
    setComplaints(prev => prev.map(c => c.id === complaintId ? { ...c, responses: [...c.responses, { id: `r${Date.now()}`, authorName, authorRole, content, timestamp: new Date() }], updatedAt: new Date() } : c));
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <DataContext.Provider value={{ posts, addPost, toggleLike, addComment, complaints, addComplaint, updateComplaintStatus, assignComplaint, addComplaintResponse, notifications, markNotificationRead, unreadCount }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useData must be used within DataProvider");
  return ctx;
}
