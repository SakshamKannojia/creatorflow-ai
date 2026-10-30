"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Plus,
  Clock,
  CheckCircle2,
  Trash2,
  Edit2,
  AlertCircle,
  ExternalLink,
  Calendar as CalendarIcon,
} from "lucide-react";
import {
  format,
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  isSameMonth,
  isSameDay,
  addDays,
  parseISO,
  isToday,
} from "date-fns";
import { AppLayout } from "@/components/layout/app-layout";
import { useAuth } from "@/context/auth-context";
import {
  getCalendarPosts,
  schedulePost,
  updateCalendarPost,
  deleteCalendarPost,
  getUserContent,
} from "@/lib/data/content-store";
import { CalendarPost, ContentItem } from "@/types/database";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import { formatDate } from "@/lib/utils";

export default function CalendarPage() {
  const { user } = useAuth();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [calendarPosts, setCalendarPosts] = useState<CalendarPost[]>([]);
  const [libraryItems, setLibraryItems] = useState<ContentItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Scheduling Modal State
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [selectedContentId, setSelectedContentId] = useState("");
  const [scheduleDateStr, setScheduleDateStr] = useState(
    format(new Date(), "yyyy-MM-dd'T'10:00"),
  );

  // Post Detail / Reschedule Modal State
  const [activePost, setActivePost] = useState<CalendarPost | null>(null);
  const [editDateStr, setEditDateStr] = useState("");
  const [editStatus, setEditStatus] = useState<
    "scheduled" | "published" | "missed"
  >("scheduled");

  // Load calendar posts and library content
  const loadCalendarData = async () => {
    setIsLoading(true);
    try {
      const [posts, content] = await Promise.all([
        getCalendarPosts(user?.id),
        getUserContent(user?.id),
      ]);
      setCalendarPosts(posts);
      setLibraryItems(content);
      if (content.length > 0 && !selectedContentId) {
        setSelectedContentId(content[0].id);
      }
    } catch (err) {
      console.error("Error loading calendar posts:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadCalendarData();
  }, [user]);

  // Calendar Days Calculation
  const calendarDays = useMemo(() => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    const days = [];
    let day = startDate;

    while (day <= endDate) {
      days.push(day);
      day = addDays(day, 1);
    }
    return days;
  }, [currentMonth]);

  const handlePrevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));
  const handleNextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const handleToday = () => setCurrentMonth(new Date());

  const handleOpenScheduleForDay = (date: Date) => {
    setScheduleDateStr(format(date, "yyyy-MM-dd'T'10:00"));
    setIsScheduleModalOpen(true);
  };

  const handleCreateSchedule = async () => {
    if (!selectedContentId || !user?.id) {
      toast.warning("Please select a content item from your library");
      return;
    }

    try {
      const newPost = await schedulePost(
        user.id,
        selectedContentId,
        new Date(scheduleDateStr).toISOString(),
      );
      setCalendarPosts((prev) => [...prev, newPost]);
      setIsScheduleModalOpen(false);
      toast.success(
        "Content scheduled",
        format(new Date(scheduleDateStr), "MMM d, h:mm a"),
      );
    } catch (err) {
      toast.error("Failed to schedule content");
    }
  };

  const handleOpenPostDetails = (post: CalendarPost) => {
    setActivePost(post);
    setEditDateStr(format(new Date(post.scheduled_date), "yyyy-MM-dd'T'HH:mm"));
    setEditStatus(post.status);
  };

  const handleUpdateSchedule = async () => {
    if (!activePost) return;
    try {
      const updated = await updateCalendarPost(activePost.id, {
        scheduled_date: new Date(editDateStr).toISOString(),
        status: editStatus,
      });

      if (updated) {
        setCalendarPosts((prev) =>
          prev.map((p) => (p.id === activePost.id ? updated : p)),
        );
        toast.success("Schedule updated");
        setActivePost(null);
      }
    } catch {
      toast.error("Failed to update schedule");
    }
  };

  const handleDeleteSchedule = async () => {
    if (!activePost) return;
    if (confirm("Remove this post from the calendar?")) {
      await deleteCalendarPost(activePost.id);
      setCalendarPosts((prev) => prev.filter((p) => p.id !== activePost.id));
      toast.info("Removed from calendar");
      setActivePost(null);
    }
  };

  return (
    <AppLayout>
      <div className="space-y-6 animate-in fade-in duration-300">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-3 border-b dark:border-slate-800/80 border-[#e8dece]">
          <div>
            <h1 className="text-2xl font-bold tracking-tight dark:text-white text-[#1c1611] flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-amber-600 to-amber-500 flex items-center justify-center text-white shadow-md shadow-amber-600/20">
                <CalendarDays className="w-4 h-4" />
              </div>
              Content Calendar
            </h1>
            <p className="text-xs dark:text-slate-400 text-[#6b5744] mt-1">
              Plan, organize, and track your upcoming publishing schedule across
              channels.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="primary"
              size="md"
              onClick={() => setIsScheduleModalOpen(true)}
            >
              <Plus className="w-4 h-4 mr-1.5" />
              Schedule Post
            </Button>
          </div>
        </div>

        {/* Calendar Controls & Month Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl dark:bg-[#0F172A] dark:border-slate-800 bg-white border border-[#e8dece] shadow-sm">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold dark:text-white text-[#1c1611] tracking-tight">
              {format(currentMonth, "MMMM yyyy")}
            </h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleToday}
              className="text-xs"
            >
              Today
            </Button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={handlePrevMonth}
              className="p-2 rounded-xl dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800 bg-[#f5efe6] border border-[#e8dece] text-[#6b5744] hover:text-[#1c1611] hover:bg-[#ede5d8] transition-colors"
              aria-label="Previous month"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNextMonth}
              className="p-2 rounded-xl dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800 bg-[#f5efe6] border border-[#e8dece] text-[#6b5744] hover:text-[#1c1611] hover:bg-[#ede5d8] transition-colors"
              aria-label="Next month"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Monthly Grid */}
        <div className="rounded-2xl dark:bg-[#0F172A]/70 dark:border-slate-800 bg-white border border-[#e8dece] overflow-hidden shadow-sm">
          {/* Days of Week Header */}
          <div className="grid grid-cols-7 border-b dark:border-slate-800 border-[#e8dece] dark:bg-slate-950/60 bg-[#fbf9f6] text-center py-2.5 text-xs font-semibold dark:text-slate-400 text-[#8c6a47] uppercase tracking-wider">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
              (dayName) => (
                <div key={dayName}>{dayName}</div>
              ),
            )}
          </div>

          {/* Days Cells */}
          <div className="grid grid-cols-7 auto-rows-fr divide-x divide-y dark:divide-slate-800/60 divide-[#e8dece]">
            {calendarDays.map((day, idx) => {
              const isCurrentMonth = isSameMonth(day, currentMonth);
              const isDayToday = isToday(day);

              // Filter posts for this day
              const postsForDay = calendarPosts.filter((p) => {
                try {
                  return isSameDay(parseISO(p.scheduled_date), day);
                } catch {
                  return false;
                }
              });

              return (
                <div
                  key={idx}
                  onClick={() => handleOpenScheduleForDay(day)}
                  className={`min-h-[110px] p-2 flex flex-col justify-between transition-colors group cursor-pointer ${
                    isCurrentMonth
                      ? "bg-transparent"
                      : "dark:bg-slate-950/30 bg-[#faf8f5]/60 opacity-50"
                  } dark:hover:bg-slate-800/40 hover:bg-[#faf8f5]`}
                >
                  {/* Cell Header: Date Number */}
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs font-semibold w-6 h-6 rounded-full flex items-center justify-center ${
                        isDayToday
                          ? "bg-amber-600 text-white font-bold shadow-md shadow-amber-600/30"
                          : isCurrentMonth
                            ? "dark:text-slate-300 text-[#1c1611]"
                            : "dark:text-slate-600 text-[#c4b49a]"
                      }`}
                    >
                      {format(day, "d")}
                    </span>

                    <span className="opacity-0 group-hover:opacity-100 transition-opacity dark:text-slate-500 dark:hover:text-amber-400 text-[#8c6a47] hover:text-amber-600">
                      <Plus className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  {/* Posts inside cell */}
                  <div className="space-y-1.5 mt-1.5 flex-1">
                    {postsForDay.slice(0, 2).map((post) => (
                      <div
                        key={post.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenPostDetails(post);
                        }}
                        className="p-1.5 rounded-lg dark:bg-slate-900/90 dark:border-slate-800 dark:hover:border-amber-500/50 dark:text-slate-200 bg-[#f5efe6] border border-[#e8dece] hover:border-amber-400 text-[11px] text-[#1c1611] transition-all flex items-center justify-between gap-1 shadow-sm"
                      >
                        <div className="flex items-center gap-1 min-w-0">
                          <span
                            className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                              post.content?.platform === "Instagram"
                                ? "bg-pink-500"
                                : post.content?.platform === "LinkedIn"
                                  ? "bg-sky-500"
                                  : post.content?.platform === "YouTube"
                                    ? "bg-red-500"
                                    : "bg-amber-500"
                            }`}
                          />
                          <span className="truncate font-medium">
                            {post.content?.title || "Scheduled Post"}
                          </span>
                        </div>
                        <span className="text-[9px] dark:text-slate-400 text-[#8c6a47] shrink-0">
                          {format(parseISO(post.scheduled_date), "h:mma")}
                        </span>
                      </div>
                    ))}

                    {postsForDay.length > 2 && (
                      <div className="text-[10px] dark:text-amber-400 text-amber-700 font-medium pl-1">
                        +{postsForDay.length - 2} more
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Disclaimers & Notes */}
        <div className="p-4 rounded-xl dark:bg-amber-950/20 dark:border-amber-600/20 dark:text-amber-300 bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <div>
            <strong className="dark:text-amber-200 text-amber-950 font-semibold">
              Content Planning Calendar:
            </strong>{" "}
            This workspace helps creators schedule and organize drafts.
            Automatic direct-to-social publishing will be available in future
            API updates.
          </div>
        </div>

        {/* Schedule Post Modal */}
        <Modal
          isOpen={isScheduleModalOpen}
          onClose={() => setIsScheduleModalOpen(false)}
          title="Schedule Content"
          description="Select a post from your library and set its publishing target date"
          size="md"
        >
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold dark:text-slate-300 text-[#6b5744] uppercase tracking-wider mb-1.5">
                Select Saved Content Piece
              </label>
              {libraryItems.length === 0 ? (
                <p className="text-xs dark:text-slate-400 text-[#8c6a47] py-3">
                  No content in library yet. Please generate a piece first.
                </p>
              ) : (
                <select
                  value={selectedContentId}
                  onChange={(e) => setSelectedContentId(e.target.value)}
                  className="w-full rounded-xl dark:bg-slate-900/90 dark:border-slate-800 dark:text-slate-100 bg-white border border-[#d8cdb8] text-[#1c1611] px-3 py-2.5 text-xs focus:outline-none focus:border-amber-600 transition-colors"
                >
                  {libraryItems.map((item) => (
                    <option
                      key={item.id}
                      value={item.id}
                      className="dark:bg-slate-900 bg-white text-[#1c1611] dark:text-white"
                    >
                      [{item.platform}] {item.title}
                    </option>
                  ))}
                </select>
              )}
            </div>

            <div>
              <Input
                label="Scheduled Date and Time"
                type="datetime-local"
                value={scheduleDateStr}
                onChange={(e) => setScheduleDateStr(e.target.value)}
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-4 border-t dark:border-slate-800 border-[#f0ebe2]">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsScheduleModalOpen(false)}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                size="md"
                onClick={handleCreateSchedule}
                disabled={libraryItems.length === 0}
              >
                <CalendarIcon className="w-4 h-4 mr-1.5" />
                Schedule Post
              </Button>
            </div>
          </div>
        </Modal>

        {/* Post Detail / Reschedule Modal */}
        {activePost && (
          <Modal
            isOpen={Boolean(activePost)}
            onClose={() => setActivePost(null)}
            title="Scheduled Post Details"
            description={`Planned for ${formatDate(activePost.scheduled_date)}`}
            size="lg"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                {activePost.content?.platform && (
                  <Badge
                    variant="platform"
                    platform={activePost.content.platform}
                  >
                    {activePost.content.platform}
                  </Badge>
                )}
                {activePost.content?.content_type && (
                  <Badge variant="secondary">
                    {activePost.content.content_type}
                  </Badge>
                )}
                <Badge
                  variant={
                    activePost.status === "published"
                      ? "success"
                      : activePost.status === "scheduled"
                        ? "purple"
                        : "danger"
                  }
                >
                  {activePost.status}
                </Badge>
              </div>

              <div>
                <h3 className="text-base font-bold dark:text-white text-[#1c1611]">
                  {activePost.content?.title || "Untitled Post"}
                </h3>
                {activePost.content?.hook && (
                  <p className="text-xs dark:text-amber-300 text-amber-800 italic mt-1 font-medium">
                    &ldquo;{activePost.content.hook}&rdquo;
                  </p>
                )}
              </div>

              <div className="p-3 rounded-xl dark:bg-slate-900 dark:border-slate-800 dark:text-slate-300 bg-[#faf8f5] border border-[#e8dece] text-xs text-[#1c1611] max-h-48 overflow-y-auto whitespace-pre-wrap">
                {activePost.content?.content}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <Input
                  label="Reschedule Target Time"
                  type="datetime-local"
                  value={editDateStr}
                  onChange={(e) => setEditDateStr(e.target.value)}
                />

                <div>
                  <label className="block text-xs font-semibold dark:text-slate-300 text-[#6b5744] uppercase tracking-wider mb-1.5">
                    Publishing Status
                  </label>
                  <select
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value as any)}
                    className="w-full rounded-xl dark:bg-slate-900 dark:border-slate-800 dark:text-slate-100 bg-white border border-[#d8cdb8] text-[#1c1611] px-3 py-2.5 text-xs focus:outline-none focus:border-amber-600 transition-colors"
                  >
                    <option
                      value="scheduled"
                      className="dark:bg-slate-900 bg-white"
                    >
                      Scheduled
                    </option>
                    <option
                      value="published"
                      className="dark:bg-slate-900 bg-white"
                    >
                      Mark as Published
                    </option>
                    <option
                      value="missed"
                      className="dark:bg-slate-900 bg-white"
                    >
                      Missed / Postponed
                    </option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t dark:border-slate-800 border-[#f0ebe2]">
                <Button
                  variant="danger"
                  size="sm"
                  onClick={handleDeleteSchedule}
                >
                  <Trash2 className="w-3.5 h-3.5 mr-1" />
                  Remove from Calendar
                </Button>

                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setActivePost(null)}
                  >
                    Close
                  </Button>
                  <Button
                    variant="primary"
                    size="md"
                    onClick={handleUpdateSchedule}
                  >
                    Save Schedule Changes
                  </Button>
                </div>
              </div>
            </div>
          </Modal>
        )}
      </div>
    </AppLayout>
  );
}
