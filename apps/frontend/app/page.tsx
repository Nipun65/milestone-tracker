"use client";

import { useEffect, useState } from "react";
import { getMilestones, addMilestone, deleteMilestone } from "../lib/api";
import type { Milestone } from "@milestone/types";

type FormState = {
  title: string;
  description: string;
  category: string;
  tags: string;
};

type Errors = Partial<FormState>;

export default function Home() {
  const [milestones, setMilestones] = useState<Milestone[]>([]);
  const [form, setForm] = useState<FormState>({
    title: "",
    description: "",
    category: "",
    tags: ""
  });

  const [errors, setErrors] = useState<Errors>({});

  const fetchData = async () => {
    try {
      const data = await getMilestones();
      setMilestones(data);
    } catch (err) {
      console.error("API error", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const validate = (): Errors => {
    const newErrors: Errors = {};

    if (!form.title.trim()) newErrors.title = "Title is required";
    if (!form.description.trim()) newErrors.description = "Description is required";
    if (!form.category.trim()) newErrors.category = "Category is required";
    if (!form.tags.trim()) newErrors.tags = "At least one tag is required";

    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    await addMilestone({
      ...form,
      tags: form.tags.split(",").map(t => t.trim())
    });

    setForm({ title: "", description: "", category: "", tags: "" });
    setErrors({});
    fetchData();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-10 px-4">
      <div className="max-w-2xl mx-auto">

        {/* Header */}
        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          Milestone Tracker
        </h1>
        <p className="text-gray-500 mb-8">
          Track your personal achievements and stay consistent 🚀
        </p>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-lg p-6 space-y-5 border border-gray-100"
        >

          {/* Title */}
          <div>
            <label className="text-sm font-medium text-gray-700">Title</label>
            <input
              placeholder="e.g. Completed React Project"
              value={form.title}
              onChange={e => setForm({ ...form, title: e.target.value })}
              className={`w-full mt-1 px-4 py-2 rounded-lg border transition
              ${errors.title
                ? "border-red-400 focus:ring-2 focus:ring-red-400"
                : "border-gray-300 focus:ring-2 focus:ring-black"}`}
            />
            {errors.title && (
              <p className="text-red-500 text-xs mt-1">{errors.title}</p>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="text-sm font-medium text-gray-700">Description</label>
            <textarea
              placeholder="What did you achieve?"
              value={form.description}
              onChange={e => setForm({ ...form, description: e.target.value })}
              className={`w-full mt-1 px-4 py-2 rounded-lg border h-24 transition
              ${errors.description
                ? "border-red-400 focus:ring-2 focus:ring-red-400"
                : "border-gray-300 focus:ring-2 focus:ring-black"}`}
            />
            {errors.description && (
              <p className="text-red-500 text-xs mt-1">{errors.description}</p>
            )}
          </div>

          {/* Category */}
          <div>
            <label className="text-sm font-medium text-gray-700">Category</label>
            <input
              placeholder="e.g. Fitness, Coding"
              value={form.category}
              onChange={e => setForm({ ...form, category: e.target.value })}
              className={`w-full mt-1 px-4 py-2 rounded-lg border transition
              ${errors.category
                ? "border-red-400 focus:ring-2 focus:ring-red-400"
                : "border-gray-300 focus:ring-2 focus:ring-black"}`}
            />
            {errors.category && (
              <p className="text-red-500 text-xs mt-1">{errors.category}</p>
            )}
          </div>

          {/* Tags */}
          <div>
            <label className="text-sm font-medium text-gray-700">Tags</label>
            <input
              placeholder="react, backend, gym"
              value={form.tags}
              onChange={e => setForm({ ...form, tags: e.target.value })}
              className={`w-full mt-1 px-4 py-2 rounded-lg border transition
              ${errors.tags
                ? "border-red-400 focus:ring-2 focus:ring-red-400"
                : "border-gray-300 focus:ring-2 focus:ring-black"}`}
            />
            {errors.tags && (
              <p className="text-red-500 text-xs mt-1">{errors.tags}</p>
            )}
          </div>

          {/* Button */}
          <button className="w-full bg-black text-white py-3 rounded-xl font-medium hover:bg-gray-800 transition">
            Add Milestone
          </button>
        </form>

        {/* FEED */}
        <div className="mt-10 space-y-4">
          {milestones.map(m => (
            <div
              key={m.id}
              className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition border"
            >
              <div className="flex justify-between items-center">
                <h2 className="font-semibold text-lg text-gray-800">
                  {m.title}
                </h2>
                <button
                  onClick={() => {
                    deleteMilestone(m.id);
                    fetchData();
                  }}
                  className="text-red-500 text-sm hover:underline"
                >
                  Delete
                </button>
              </div>

              <p className="text-gray-600 mt-2">{m.description}</p>

              <div className="mt-2 text-sm text-indigo-500">
                {m.category}
              </div>

              <div className="flex gap-2 mt-3 flex-wrap">
                {m.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="bg-gray-200 px-2 py-1 rounded-full text-xs"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* EMPTY STATE */}
        {milestones.length === 0 && (
          <div className="text-center mt-16 text-gray-400">
            <p className="text-lg">No milestones yet</p>
            <p className="text-sm">Start adding your first achievement 🚀</p>
          </div>
        )}

      </div>
    </div>
  );
}