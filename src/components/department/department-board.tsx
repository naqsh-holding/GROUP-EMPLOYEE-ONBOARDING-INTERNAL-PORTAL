"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  FileText,
  MessageCircle,
  MoreHorizontal,
  Plus,
  Search,
  SlidersHorizontal,
  Users,
} from "lucide-react";
import { cn } from "cn";
import { asset } from "@/lib/asset";

const MALE_AVATAR = "/brand/team/male-avatar.jpg";
const FEMALE_AVATAR = "/brand/team/female-avatar.jpg";
const MEMBER_CARD_NAQSH = "/brand/team/member-card-naqsh.jpg";

export type MemberStatus = "onShift" | "remote" | "late" | "onLeave";
export type TaskStatus =
  | "inProgress"
  | "dueToday"
  | "overdue"
  | "completed"
  | "scheduled";
export type TaskIcon = "clock" | "file" | "users";

export type DepartmentMember = {
  id: string;
  name: string;
  title: string;
  tag: string;
  location: string;
  status: MemberStatus;
  email: string;
  gender: "male" | "female";
};

export type DepartmentTask = {
  id: string;
  ownerId: string;
  title: string;
  time: string;
  status: TaskStatus;
  icon: TaskIcon;
};

type Copy = {
  boardTitle: string;
  contact: string;
  active: string;
  present: string;
  absent: string;
  teamMembers: string;
  people: string;
  searchTeam: string;
  filter: string;
  all: string;
  onShift: string;
  remote: string;
  late: string;
  onLeave: string;
  todayActivity: string;
  tasks: string;
  searchTasks: string;
  inProgress: string;
  dueToday: string;
  overdue: string;
  completed: string;
  scheduled: string;
  status: string;
  openTask: string;
  noPeople: string;
  noTasks: string;
};

const memberStatusDot: Record<MemberStatus, string> = {
  onShift: "bg-[#c8f542]",
  remote: "bg-white/35",
  late: "bg-[#ff9f43]",
  onLeave: "bg-[#ff5c5c]",
};

const taskStatusDot: Record<TaskStatus, string> = {
  inProgress: "bg-[#c8f542]",
  dueToday: "bg-[#ff9f43]",
  overdue: "bg-[#ff5c5c]",
  completed: "bg-white/35",
  scheduled: "bg-white/35",
};

function avatarSrc(gender: DepartmentMember["gender"]) {
  return asset(gender === "male" ? MALE_AVATAR : FEMALE_AVATAR);
}

function Portrait({
  name,
  gender,
  className,
}: {
  name: string;
  gender: DepartmentMember["gender"];
  className?: string;
}) {
  return (
    <span
      className={cn(
        "relative overflow-hidden rounded-full bg-[#2a2a2a] ring-1 ring-white/12",
        className,
      )}
    >
      <Image
        src={avatarSrc(gender)}
        alt={name}
        fill
        sizes="64px"
        className="object-cover object-[center_22%] brightness-125 contrast-110"
      />
    </span>
  );
}

function Toolbar({
  title,
  subtitle,
  searchLabel,
  searchValue,
  onSearchChange,
  filterLabel,
  filters,
  activeFilter,
  onFilterChange,
}: {
  title: string;
  subtitle: string;
  searchLabel: string;
  searchValue: string;
  onSearchChange: (value: string) => void;
  filterLabel: string;
  filters: { id: string; label: string; dot?: string }[];
  activeFilter: string;
  onFilterChange: (id: string) => void;
}) {
  const [searchOpen, setSearchOpen] = useState(searchValue.length > 0);

  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
          {title}
        </h2>
        <p className="mt-1 text-sm text-white/40">{subtitle}</p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-1">
          <button
            type="button"
            className="grid size-9 place-items-center rounded-full text-white/55 transition-colors hover:bg-white/8 hover:text-white"
            aria-label={searchLabel}
            aria-pressed={searchOpen}
            onClick={() => setSearchOpen((open) => !open)}
          >
            <Search className="size-4" />
          </button>
          {searchOpen ? (
            <input
              value={searchValue}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder={searchLabel}
              className="h-9 w-40 rounded-full bg-[#141414] px-3 text-sm text-white outline-none ring-1 ring-white/10 placeholder:text-white/35 sm:w-48"
            />
          ) : null}
          <button
            type="button"
            className="grid size-9 place-items-center rounded-full text-white/55 transition-colors hover:bg-white/8 hover:text-white"
            aria-label={filterLabel}
            onClick={() => onFilterChange("all")}
          >
            <SlidersHorizontal className="size-4" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {filters.map((filter) => {
            const active = filter.id === activeFilter;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => onFilterChange(filter.id)}
                className={cn(
                  "inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-sm transition-colors",
                  active
                    ? "bg-white text-black"
                    : "text-white/55 hover:bg-white/8 hover:text-white",
                )}
              >
                {filter.dot ? (
                  <span className={cn("size-1.5 rounded-full", filter.dot)} />
                ) : null}
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function DepartmentBoard({
  contactHref,
  members,
  tasks,
  copy,
}: {
  contactHref: string;
  members: readonly DepartmentMember[];
  tasks: readonly DepartmentTask[];
  copy: Copy;
}) {
  const [memberQuery, setMemberQuery] = useState("");
  const [memberFilter, setMemberFilter] = useState("all");
  const [taskQuery, setTaskQuery] = useState("");
  const [taskFilter, setTaskFilter] = useState("all");

  const memberById = useMemo(() => {
    return new Map(members.map((member) => [member.id, member]));
  }, [members]);

  const stats = useMemo(() => {
    const active = members.length;
    const present = members.filter(
      (member) => member.status === "onShift" || member.status === "late",
    ).length;
    const absent = members.filter((member) => member.status === "onLeave").length;
    return { active, present, absent };
  }, [members]);

  const visibleMembers = useMemo(() => {
    const query = memberQuery.trim().toLowerCase();
    return members.filter((member) => {
      const matchesFilter =
        memberFilter === "all" || member.status === memberFilter;
      const haystack = `${member.name} ${member.title} ${member.tag} ${member.location}`;
      const matchesQuery =
        query.length === 0 || haystack.toLowerCase().includes(query);
      return matchesFilter && matchesQuery;
    });
  }, [memberFilter, memberQuery, members]);

  const visibleTasks = useMemo(() => {
    const query = taskQuery.trim().toLowerCase();
    return tasks.filter((task) => {
      const owner = memberById.get(task.ownerId);
      const matchesFilter = taskFilter === "all" || task.status === taskFilter;
      const haystack = `${task.title} ${owner?.name ?? ""} ${owner?.title ?? ""}`;
      const matchesQuery =
        query.length === 0 || haystack.toLowerCase().includes(query);
      return matchesFilter && matchesQuery;
    });
  }, [memberById, taskFilter, taskQuery, tasks]);

  const memberFilters = [
    { id: "all", label: copy.all },
    { id: "onShift", label: copy.onShift, dot: memberStatusDot.onShift },
    { id: "remote", label: copy.remote, dot: memberStatusDot.remote },
    { id: "late", label: copy.late, dot: memberStatusDot.late },
    { id: "onLeave", label: copy.onLeave, dot: memberStatusDot.onLeave },
  ];

  const taskFilters = [
    { id: "all", label: copy.all },
    { id: "inProgress", label: copy.inProgress, dot: taskStatusDot.inProgress },
    { id: "dueToday", label: copy.dueToday, dot: taskStatusDot.dueToday },
    { id: "overdue", label: copy.overdue, dot: taskStatusDot.overdue },
    { id: "completed", label: copy.completed, dot: taskStatusDot.completed },
  ];

  const taskStatusLabel: Record<TaskStatus, string> = {
    inProgress: copy.inProgress,
    dueToday: copy.dueToday,
    overdue: copy.overdue,
    completed: copy.completed,
    scheduled: copy.scheduled,
  };

  const memberStatusLabel: Record<MemberStatus, string> = {
    onShift: copy.onShift,
    remote: copy.remote,
    late: copy.late,
    onLeave: copy.onLeave,
  };

  return (
    <div className="portal-department -mx-4 -my-6 min-h-[calc(100%+3rem)] bg-black px-4 py-8 sm:-mx-8 sm:-my-8 sm:min-h-[calc(100%+4rem)] sm:px-8 sm:py-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10">
        <header className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              {copy.boardTitle}
            </h1>
            <a
              href={contactHref}
              className="inline-flex h-10 items-center gap-2 self-start rounded-full bg-white px-4 text-sm font-medium text-black transition-transform hover:-translate-y-0.5"
            >
              <Plus className="size-4" />
              {copy.contact}
            </a>
          </div>

          <div className="flex items-end gap-8 sm:gap-10">
            {[
              { value: stats.active, label: copy.active, dot: "bg-[#c8f542]" },
              { value: stats.present, label: copy.present, dot: "bg-[#c8f542]" },
              { value: stats.absent, label: copy.absent, dot: "bg-[#ff5c5c]" },
            ].map((stat) => (
              <div key={stat.label} className="flex items-start gap-2">
                <span className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  {stat.value}
                </span>
                <span className="mt-1 flex items-center gap-1.5 text-xs text-white/40">
                  <span className={cn("size-1.5 rounded-full", stat.dot)} />
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </header>

        <section className="space-y-5">
          <Toolbar
            title={copy.teamMembers}
            subtitle={copy.people.replace("{count}", String(members.length))}
            searchLabel={copy.searchTeam}
            searchValue={memberQuery}
            onSearchChange={setMemberQuery}
            filterLabel={copy.filter}
            filters={memberFilters}
            activeFilter={memberFilter}
            onFilterChange={setMemberFilter}
          />

          {visibleMembers.length === 0 ? (
            <p className="rounded-[1.4rem] bg-[#141414] px-5 py-8 text-sm text-white/45">
              {copy.noPeople}
            </p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {visibleMembers.map((member) => (
                <article
                  key={member.id}
                  className="group flex min-h-[16.5rem] overflow-hidden rounded-[1.4rem] bg-[#252628]"
                >
                  <span
                    aria-hidden
                    className="relative w-[4.6rem] shrink-0 overflow-hidden sm:w-[5.1rem]"
                  >
                    <Image
                      src={asset(MEMBER_CARD_NAQSH)}
                      alt=""
                      fill
                      sizes="82px"
                      className="object-cover object-left transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transform-none motion-reduce:transition-none"
                    />
                  </span>
                  <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
                    <div className="flex items-start justify-between">
                      <Portrait
                        name={member.name}
                        gender={member.gender}
                        className="size-12 sm:size-14"
                      />
                      <a
                        href={`mailto:${member.email}`}
                        className="grid size-8 place-items-center rounded-full text-white/35 transition-colors hover:bg-white/8 hover:text-white"
                        aria-label={member.email}
                      >
                        <MoreHorizontal className="size-4" />
                      </a>
                    </div>
                    <h3 className="mt-5 text-[17px] font-semibold tracking-tight text-white">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-sm text-white/45">{member.title}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      <span className="rounded-full bg-white/6 px-2.5 py-1 text-[11px] text-white/55 ring-1 ring-white/8">
                        {member.tag}
                      </span>
                      <span className="rounded-full bg-white/6 px-2.5 py-1 text-[11px] text-white/55 ring-1 ring-white/8">
                        {member.location}
                      </span>
                    </div>
                    <div className="mt-auto flex items-center gap-2 pt-5 text-sm text-white/80">
                      <span
                        className={cn(
                          "size-2 rounded-full",
                          memberStatusDot[member.status],
                        )}
                      />
                      {memberStatusLabel[member.status]}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="space-y-5">
          <Toolbar
            title={copy.todayActivity}
            subtitle={copy.tasks.replace("{count}", String(tasks.length))}
            searchLabel={copy.searchTasks}
            searchValue={taskQuery}
            onSearchChange={setTaskQuery}
            filterLabel={copy.filter}
            filters={taskFilters}
            activeFilter={taskFilter}
            onFilterChange={setTaskFilter}
          />

          {visibleTasks.length === 0 ? (
            <p className="rounded-[1.4rem] bg-[#141414] px-5 py-8 text-sm text-white/45">
              {copy.noTasks}
            </p>
          ) : (
            <div className="grid gap-3 lg:grid-cols-3">
              {visibleTasks.map((task, index) => {
                const owner = memberById.get(task.ownerId);
                const featured = index === 0 && task.status === "inProgress";
                const Icon =
                  task.icon === "clock"
                    ? Clock3
                    : task.icon === "users"
                      ? Users
                      : FileText;

                return (
                  <article
                    key={task.id}
                    className={cn(
                      "flex min-h-[16.5rem] flex-col rounded-[1.6rem] p-5",
                      featured ? "bg-white text-black" : "bg-[#141414] text-white",
                    )}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        {owner ? (
                          <Portrait
                            name={owner.name}
                            gender={owner.gender}
                            className="size-12"
                          />
                        ) : null}
                        <div>
                          <p
                            className={cn(
                              "text-sm font-semibold",
                              featured ? "text-black" : "text-white",
                            )}
                          >
                            {owner?.name}
                          </p>
                          <p
                            className={cn(
                              "text-xs",
                              featured ? "text-black/50" : "text-white/45",
                            )}
                          >
                            {owner?.title}
                          </p>
                        </div>
                      </div>
                      <MoreHorizontal
                        className={cn(
                          "size-4",
                          featured ? "text-black/35" : "text-white/35",
                        )}
                      />
                    </div>

                    <div className="mt-8 flex items-start gap-3">
                      <span
                        className={cn(
                          "grid size-10 place-items-center rounded-full ring-1",
                          featured
                            ? "bg-black/5 ring-black/10"
                            : "bg-white/6 ring-white/8",
                        )}
                      >
                        <Icon className="size-4" strokeWidth={1.7} />
                      </span>
                      <div>
                        <h3 className="text-lg font-semibold tracking-tight">
                          {task.title}
                        </h3>
                        <p
                          className={cn(
                            "mt-1 flex items-center gap-1.5 text-xs",
                            featured ? "text-black/50" : "text-white/45",
                          )}
                        >
                          <CalendarDays className="size-3.5" />
                          {task.time}
                        </p>
                      </div>
                    </div>

                    <div className="mt-auto flex items-end justify-between gap-3 pt-8">
                      <div>
                        <p
                          className={cn(
                            "text-xs",
                            featured ? "text-black/40" : "text-white/35",
                          )}
                        >
                          {copy.status}
                        </p>
                        <span
                          className={cn(
                            "mt-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs",
                            featured
                              ? "bg-black/6 text-black"
                              : "bg-white/6 text-white/80",
                          )}
                        >
                          <span
                            className={cn(
                              "size-1.5 rounded-full",
                              featured && task.status === "inProgress"
                                ? "bg-black"
                                : taskStatusDot[task.status],
                            )}
                          />
                          {taskStatusLabel[task.status]}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className={cn(
                            "grid size-9 place-items-center rounded-full",
                            featured ? "text-black/35" : "text-white/35",
                          )}
                        >
                          <MessageCircle className="size-4" />
                        </span>
                        <button
                          type="button"
                          aria-label={copy.openTask}
                          className={cn(
                            "grid size-10 place-items-center rounded-full transition-transform hover:scale-105",
                            featured
                              ? "bg-black text-white"
                              : "bg-white text-black",
                          )}
                        >
                          <ArrowRight className="size-4 rtl:rotate-180" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
