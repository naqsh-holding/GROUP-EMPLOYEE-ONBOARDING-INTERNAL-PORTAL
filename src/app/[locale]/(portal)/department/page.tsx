import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { DepartmentBoard } from "@/components/department/department-board";
import {
  sampleDepartmentTasks,
  sampleDepartmentTeam,
} from "@/lib/prototype/data";

export default async function DepartmentPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Department");
  const isArabic = (await getLocale()) === "ar";

  const members = sampleDepartmentTeam.map((member) => ({
    id: member.id,
    name: isArabic ? member.nameAr : member.nameEn,
    title: isArabic ? member.titleAr : member.titleEn,
    tag: isArabic ? member.tagAr : member.tagEn,
    location: isArabic ? member.locationAr : member.locationEn,
    status: member.status,
    email: member.email,
    gender: member.gender,
  }));

  const tasks = sampleDepartmentTasks.map((task) => ({
    id: task.id,
    ownerId: task.ownerId,
    title: isArabic ? task.titleAr : task.titleEn,
    time: isArabic ? task.timeAr : task.timeEn,
    status: task.status,
    icon: task.icon,
  }));

  return (
    <DepartmentBoard
      contactHref={`mailto:${
        sampleDepartmentTeam.find((member) => member.id === "omar-nasser")
          ?.email ?? "omar.nasser@naqsh.example"
      }`}
      members={members}
      tasks={tasks}
      copy={{
        boardTitle: t("boardTitle"),
        contact: t("contact"),
        active: t("active"),
        present: t("present"),
        absent: t("absent"),
        teamMembers: t("teamMembers"),
        people: t("people", { count: sampleDepartmentTeam.length }),
        searchTeam: t("searchTeam"),
        filter: t("filter"),
        all: t("all"),
        onShift: t("onShift"),
        remote: t("remote"),
        late: t("late"),
        onLeave: t("onLeave"),
        todayActivity: t("todayActivity"),
        tasks: t("tasks", { count: sampleDepartmentTasks.length }),
        searchTasks: t("searchTasks"),
        inProgress: t("inProgress"),
        dueToday: t("dueToday"),
        overdue: t("overdue"),
        completed: t("completed"),
        scheduled: t("scheduled"),
        status: t("status"),
        openTask: t("openTask"),
        noPeople: t("noPeople"),
        noTasks: t("noTasks"),
      }}
    />
  );
}
