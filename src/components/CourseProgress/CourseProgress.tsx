import { useOptimistic, useState, useTransition } from "react";
import { CheckCircle, CheckCircle2 } from "lucide-react";

import type { CourseDetails, Module } from "../../shared/api/mocks/courses";
import api from "../../shared/api/client";
import {
  useMutation,
  useQueryClient,
  useSuspenseQuery,
} from "@tanstack/react-query";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  toggleModuleOptimistic,
  toggleModuleThunk,
} from "@/store/slices/coursesSlice";

interface CourseProgressProps {
  courseId: string;
}

export default function CourseProgress({ courseId }: CourseProgressProps) {
  const dispatch = useAppDispatch();
  const [pendingModule, setPendingModule] = useState<string | null>(null);

  const courseDetails = useAppSelector((state) =>
    state.courses.items.find((c) => c.id === courseId),
  );

  if (!courseDetails) {
    return <div>Курс не знайдено.</div>;
  }

  const handleToggleModule = async (module: Module) => {
    setPendingModule(module.name);
    dispatch(toggleModuleOptimistic({ courseId, moduleName: module.name }));

    try {
      await dispatch(
        toggleModuleThunk({ courseId, moduleName: module.name }),
      ).unwrap();
    } catch {
      alert("Не вдалось зберегти прогрес модуля. Спробуйте ще раз.");
    } finally {
      setPendingModule(null);
    }
  };

  const progressPercentage = Math.min(
    100,
    Math.round(
      (courseDetails.completedModules / (courseDetails.modules.length || 1)) *
        100,
    ),
  );

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 w-full max-width-sm">
      <h3 className="font-bold text-lg text-gray-800 mb-4">
        📈 Прогрес курсу: {courseDetails?.title}
      </h3>

      <div className="space-y-4 mb-6">
        <div>
          <div>
            <p className="font-medium text-gray-600">
              {courseDetails?.description}
            </p>
          </div>

          <div className="flex justify-between text-sm mb-1">
            <span className="font-medium text-gray-600">Пройдено уроків: </span>
            <span className="font-bold text-blue-600">
              {courseDetails.completedModules} / {courseDetails?.modules.length}
            </span>
          </div>

          <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
            <div
              className="bg-blue-600 h-2.5 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>

        <div>
          {courseDetails?.modules.map((m, index) => {
            return (
              <div key={m.name} className="flex justify-between">
                <div>
                  <span className="font-mono">{index + 1}.</span>{" "}
                  <span className="font-bold tracking-wide">{m.name}</span>
                </div>

                <button
                  disabled={pendingModule === m.name}
                  onClick={() => handleToggleModule(m)}
                  className={`px-3 py-1 text-sm rounded-md transition-colors ${
                    m.isCompleted ? "text-green-700" : "text-gray-700"
                  }`}
                >
                  {m.isCompleted ? <CheckCircle /> : <CheckCircle2 />}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
