import { useEffect, useState } from "react";

import { useAppDispatch, useAppSelector } from "@/shared/model/redux";

import { CourseProgressWrapper } from "@/entities/course";
import { CourseCard } from "@/entities/course";
import {
  fetchCoursesThunk,
  selectCourse,
  setSearchQuery,
} from "@/entities/course";

import { FocusTimer } from "@/features/focus-timer";
import { EditProfileForm } from "@/features/edit-profile";

import { Section } from "@/shared/ui/Section";

export function DashboardPage() {
  const [userProfile, setUserProfile] = useState({
    name: "Володимир Юркевіч",
    group: "P-410",
    isOnline: true,
  });

  const handleTransfer = () => {
    setUserProfile({ ...userProfile, isOnline: !userProfile.isOnline });
  };

  const dispatch = useAppDispatch();
  const { items, selectedCourseId, searchQuery, status, error } =
    useAppSelector((state) => state.courses);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchCoursesThunk());
    }
  }, [status, dispatch]);

  const filteredCourses = items.filter((c) =>
    c.title.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const coursesContent =
    status === "loading" ? (
      <div>Завантаження курсів...</div>
    ) : status === "failed" ? (
      <div>Помилка завантаження курсів: {error}</div>
    ) : filteredCourses.length > 0 ? (
      filteredCourses.map((course) => (
        <CourseCard
          key={course.id}
          {...course}
          onSelect={() => dispatch(selectCourse(course.id))}
        />
      ))
    ) : (
      <div>Курси не знайдено.</div>
    );

  return (
    <div>
      <EditProfileForm />

      <div className="p-5 m-2 w-72">
        <p className="text-gray-600 mt-2">Група: {userProfile.group}</p>
        <p className="text-gray-600 mt-2">
          Статус:{" "}
          {userProfile.isOnline ? (
            <span className="text-green-500">Онлайн</span>
          ) : (
            <span className="text-red-500">Офлайн</span>
          )}
        </p>
        <button
          className="mt-2 px-4 py-2 bg-blue-500 text-white rounded"
          onClick={handleTransfer}
        >
          {userProfile.isOnline ? "Вийти з онлайн" : "Увійти в онлайн"}
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-6 items-start">
        <aside className="w-full flex flex-col gap-6 ml-4">
          <CourseProgressWrapper id={selectedCourseId} />

          <FocusTimer />
        </aside>

        <div className="flex flex-col">
          <Section title="Мої курси">
            <input
              type="text"
              placeholder="Пошук курсу..."
              value={searchQuery}
              onChange={(e) => dispatch(setSearchQuery(e.target.value))}
            />

            <div className="flex flex-wrap">{coursesContent}</div>
          </Section>

          <Section title="Мої завдання">
            <p>Тут будуть домашні завдання...</p>
          </Section>

          <Section title="Мої заняття">
            <p>Тут будуть відвідані та майбутні заняття...</p>
          </Section>
        </div>
      </div>
    </div>
  );
}
