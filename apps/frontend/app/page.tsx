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
    <div className="h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      
      <div className="max-w-7xl mx-auto mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Milestone Tracker
        </h1>
        <p className="text-gray-500">
          Track your achievements 🚀
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 h-[calc(100vh-120px)]">

        <div className="md:col-span-2 bg-white rounded-2xl shadow-lg p-6 overflow-y-auto">
          <form onSubmit={handleSubmit} className="space-y-5">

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

            <button className="w-full bg-black text-white py-3 rounded-xl font-medium hover:bg-gray-800 transition cursor-pointer">
              Add Milestone
            </button>
          </form>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-4 overflow-y-auto">
          <h2 className="text-lg font-semibold mb-4">Your Milestones</h2>

          <div className="space-y-4">
            {milestones.map(m => (
              <div
                key={m.id}
                className="border p-4 rounded-xl hover:shadow-md transition"
              >
                <div className="flex justify-between">
                  <h3 className="font-medium">{m.title}</h3>
                  <button
                    onClick={() => {
                      deleteMilestone(m.id);
                      fetchData();
                    }}
                    className="text-red-500 text-xs cursor-pointer"
                  >
                    Delete
                  </button>
                </div>

                <p className="text-sm text-gray-600 mt-1">
                  {m.description}
                </p>

                <div className="text-xs text-indigo-500 mt-2">
                  {m.category}
                </div>

                <div className="flex flex-wrap gap-1 mt-2">
                  {m.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-xs bg-gray-200 px-2 py-1 rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {milestones.length === 0 && (
            <p className="text-center text-gray-400 mt-10 text-sm">
              No milestones yet 🚀
            </p>
          )}
        </div>
      </div>
    </div>
  );
}