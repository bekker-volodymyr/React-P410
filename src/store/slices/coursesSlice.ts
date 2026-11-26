import { createAsyncThunk } from "@reduxjs/toolkit";
import type { CourseDetails } from "@/data/courses";
import api from "@/api/client";

interface CoursesState {
  items: CourseDetails[];
  selectedCourseId: string | null;
  searchQuery: string;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: CoursesState = {
  items: [],
  selectedCourseId: null,
  searchQuery: "",
  status: "idle",
  error: null,
};

export const fetchCoursesThunk = createAsyncThunk(
  "courses/fetchAll",
  async () => {
    const response = await api.get<CourseDetails[]>("/api/courses");
    return response.data;
  },
);
