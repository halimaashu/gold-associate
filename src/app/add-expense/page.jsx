"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, TriangleThunderbolt, Pencil, Display, Lock, Picture, TrashBin } from "@gravity-ui/icons";
import { Button, FieldError, Form, Input, Label, TextField } from "@heroui/react";
import { authClient } from "../../lib/auth-client";

const categories = [
  { value: "electricity", label: "Electricity Bill", hint: "Monthly power bill", Icon: TriangleThunderbolt },
  { value: "office_supplies", label: "Office Supplies", hint: "Supplies & equipment", Icon: Pencil },
  { value: "software", label: "Software", hint: "Subscriptions", Icon: Display },
];

const MAX_SIZE = 5 * 1024 * 1024; // 5 MB
const API = process.env.NEXT_PUBLIC_API_URL;

const fieldClass =
  "w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#e32026] focus:ring-2 focus:ring-[#e32026]/20";

const thisMonth = () => new Date().toISOString().slice(0, 7);

// Upload one image to ImgBB and return its hosted URL
async function uploadToImgBB(file) {
  const body = new FormData();
  body.append("image", file);

  const res = await fetch(
    `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_KEY}`,
    { method: "POST", body }
  );
  const json = await res.json();
  console.log("ImgBB response:", json);

  if (!res.ok || !json.success) {
    throw new Error(json?.error?.message || "Receipt upload failed.");
  }
  return json.data.display_url || json.data.url;
}

// Read a file as a base64 string (without the "data:...;base64," prefix)
const fileToBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(",")[1]);
    reader.onerror = () => reject(new Error("Could not read the image."));
    reader.readAsDataURL(file);
  });

export default function AddExpensePage() {
  const router = useRouter();
  const fileRef = useRef(null);
  const { data: session, isPending } = authClient.useSession();

  const [category, setCategory] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(null);

  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState("");
  const [aiUsed, setAiUsed] = useState(false);

  useEffect(() => {
    if (!isPending && !session) router.replace("/login");
  }, [isPending, session, router]);

  // Free the preview URL when it changes or the page closes
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  if (isPending || !session) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-10">
        <div className="h-40 animate-pulse rounded-3xl bg-gray-100" />
        <div className="mt-6 h-96 animate-pulse rounded-3xl bg-gray-100" />
      </main>
    );
  }

  const { user } = session;
  console.log(user?.department,"DDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDD")

  // Only managers can add expenses (admins are blocked too)
  if (user.role !== "manager") {
    return (
      <main className="mx-auto flex min-h-[60vh] max-w-md items-center justify-center px-4">
        <div className="rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-xl">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#e32026]/10 text-[#e32026]">
            <Lock width={26} height={26} />
          </div>
          <h1 className="mt-4 font-[family-name:var(--font-nunito)] text-2xl font-extrabold text-gray-900">
            Managers only
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Expenses can only be added by Department Managers. Admins can review
            all spending from the dashboard.
          </p>
          <Link
            href="/dashboard"
            className="mt-6 inline-block rounded-xl bg-[#e32026] px-6 py-3 text-sm font-semibold text-white hover:bg-[#c71b21]"
          >
            Go to Dashboard
          </Link>
        </div>
      </main>
    );
  }

  const onPickFile = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;

    if (!f.type.startsWith("image/")) {
      setError("Receipt must be an image (JPG, PNG, WEBP).");
      e.target.value = "";
      return;
    }
    if (f.size > MAX_SIZE) {
      setError("Receipt image must be 5 MB or smaller.");
      e.target.value = "";
      return;
    }
    setError("");
    setAiError("");
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const removeFile = () => {
    setFile(null);
    setPreview("");
    setAiError("");
    if (fileRef.current) fileRef.current.value = "";
  };

  const resetAll = () => {
    setCategory("");
    setNotes("");
    setAiUsed(false);
    removeFile();
    setError("");
  };

  // Ask the server (Gemini) to describe the receipt image
  const generateDescription = async () => {
    if (!file || aiLoading) return;
    setAiError("");
    setAiLoading(true);
    try {
      const base64Image = await fileToBase64(file);
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/generate-description`, {
        method: "POST",
        
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ base64Image, mimeType: file.type }),
      });
      const data = await res.json();
      console.log("AI description response:", res.status, data);

      if (!res.ok) throw new Error(data.error || "Could not generate a description.");
      setNotes((data.description || "").slice(0, 300)); // matches the 300 limit
      setAiUsed(true);
    } catch (err) {
      console.error("AI description error:", err);
      setAiError(err.message || "Could not generate a description.");
    } finally {
      setAiLoading(false);
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!category) return setError("Please choose a cost type.");

    const fd = new FormData(e.currentTarget);
    setLoading(true);

    try {
      // 1) Upload the receipt image (optional)
      let receiptUrl;
      if (file) receiptUrl = await uploadToImgBB(file);

      // 2) Build the payload (department comes from the server session)
      const payload = {
        month: fd.get("month"),
         department: user?.department,
        category,
        amount: Number(fd.get("amount")),
        receiptUrl,
        notes: notes.trim() || undefined,
      };
      console.log("Expense payload:", payload);

      // 3) Save to the Express API
      const res = await fetch(`${API}/api/expenses`, {
        method: "POST",
        credentials: "include", // required for the session cookie
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      console.log("Server response:", res.status, data);

      if (!res.ok) {
        setError(data.error || data.errors?.join(" ") || "Could not save the expense.");
      } else {
        setSaved(data);
      }
    } catch (err) {
      console.error("Add expense error:", err);
      setError(err.message || "Cannot reach the server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Success screen
  if (saved) {
    const cat = categories.find((c) => c.value === saved.category);
    return (
      <main className="mx-auto flex min-h-[60vh] max-w-md items-center justify-center px-4">
        <div className="w-full rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-xl">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-600">
            <Check width={28} height={28} />
          </div>
          <h1 className="mt-4 font-[family-name:var(--font-nunito)] text-2xl font-extrabold text-gray-900">
            Expense saved
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            {cat?.label} · {saved.month} · ৳ {Number(saved.amount).toLocaleString("en-BD")}
          </p>
          <div className="mt-6 flex flex-col gap-5 sm:flex-row">
            <Button
              className="px-5 py-2 mx-auto rounded-xl md:flex-1 bg-[#e32026] text-white "
              onPress={() => {
                setSaved(null);
                resetAll();
              }}
            >
              Add another
            </Button>
           <button>
             <Link
              href="/dashboard"
              className="flex-1 rounded-xl border border-gray-300 px-4 py-3 text-center text-sm font-semibold text-gray-800 hover:border-[#e32026] hover:text-[#e32026]"
            >
              View history
            </Link>
           </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6 md:py-12">
      {/* Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#e32026] to-[#a3151a] p-6 text-white shadow-xl sm:p-8">
        <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
        <span className="relative inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">
          {user.department} Department
        </span>
        <h1 className="relative mt-3 font-[family-name:var(--font-nunito)] text-3xl font-extrabold">
          Add monthly expense
        </h1>
        <p className="relative mt-1 text-sm text-white/85">
          Record a bill for your department in under a minute.
        </p>
      </div>

      {/* Form card */}
      <div className="mt-6 rounded-3xl border border-gray-200 bg-white p-5 shadow-xl sm:p-8">
        <Form className="flex flex-col gap-6" onSubmit={onSubmit} onReset={resetAll}>
          {/* Department (locked) */}
          <div>
            <p className="mb-1.5 text-sm font-medium text-gray-700">Department</p>
            <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm">
              <span className="font-semibold text-gray-900">{user.department}</span>
              <span className="flex items-center gap-1 text-xs text-gray-500">
                <Lock width={12} height={12} /> Auto-filled from your account
              </span>
            </div>
          </div>

          {/* Category cards */}
          <div>
            <p className="mb-2 text-sm font-medium text-gray-700">Cost type</p>
            <div className="grid gap-3 sm:grid-cols-3">
              {categories.map(({ value, label, hint, Icon }) => {
                const active = category === value;
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setCategory(value)}
                    aria-pressed={active}
                    className={`rounded-2xl border p-4 text-left transition ${
                      active
                        ? "border-[#e32026] bg-[#e32026]/5 ring-2 ring-[#e32026]/20"
                        : "border-gray-200 hover:border-[#e32026]/50"
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                        active ? "bg-[#e32026] text-white" : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      <Icon width={18} height={18} />
                    </span>
                    <p className="mt-3 text-sm font-bold text-gray-900">{label}</p>
                    <p className="text-xs text-gray-500">{hint}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Month */}
          <div>
            <label htmlFor="month" className="mb-1.5 block text-sm font-medium text-gray-700">
              Month
            </label>
            <input
              id="month"
              name="month"
              type="month"
              required
              defaultValue={thisMonth()}
              max={thisMonth()}
              className={fieldClass}
            />
          </div>

          {/* Amount */}
          <TextField
            isRequired
            name="amount"
            validate={(v) => {
              const n = Number(v);
              if (!v || !Number.isFinite(n)) return "Enter a valid amount";
              if (n <= 0) return "Amount must be greater than 0";
              return null;
            }}
          >
            <Label>Amount (BDT)</Label>
            <Input inputMode="decimal" placeholder="e.g. 12500" />
            <FieldError />
          </TextField>

          {/* Receipt image */}
          <div>
            <p className="mb-1.5 text-sm font-medium text-gray-700">Receipt image (optional)</p>

            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={onPickFile}
              className="hidden"
            />

            {!file ? (
              <Button type="button" variant="secondary" onPress={() => fileRef.current?.click()}>
                <Picture />
                Choose receipt image
              </Button>
            ) : (
              <div className="flex items-center gap-3 rounded-xl border border-gray-200 p-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={preview} alt="Receipt preview" className="h-16 w-16 rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-gray-900">{file.name}</p>
                  <p className="text-xs text-gray-500">{(file.size / 1024).toFixed(0)} KB</p>
                </div>
                <Button type="button" variant="secondary" isIconOnly aria-label="Remove image" onPress={removeFile}>
                  <TrashBin />
                </Button>
              </div>
            )}
            <p className="mt-1.5 text-xs text-gray-500">JPG, PNG or WEBP, up to 5 MB.</p>
          </div>

          {/* Notes + AI description */}
          <div>
            <div className="mb-1.5 flex items-center justify-between gap-3">
              <label htmlFor="notes" className="text-sm font-medium text-gray-700">
                Notes (optional)
              </label>
              <Button
                type="button"
                size="sm"
                variant="secondary"
                isDisabled={!file || aiLoading}
                onPress={generateDescription}
              >
                {aiLoading ? "Generating..." : "Generate with AI"}
              </Button>
            </div>

            <textarea
              id="notes"
              name="notes"
              rows={3}
              maxLength={300}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={file ? "Write a note, or use Generate with AI" : "Add a receipt image to use AI"}
              className={fieldClass}
            />

            <div className="mt-1.5 flex justify-between text-xs text-gray-500">
              <span>{aiUsed ? "AI-generated. Please check it before saving." : "\u00A0"}</span>
              <span>{notes.length}/300</span>
            </div>

            {aiError && (
              <p role="alert" className="mt-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                {aiError}
              </p>
            )}
          </div>

          {error && (
            <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <div className="flex gap-3">
            <Button type="submit" isDisabled={loading} className="bg-[#e32026] text-white">
              <Check />
              {loading ? "Saving..." : "Save expense"}
            </Button>
            <Button type="reset" variant="secondary">
              Reset
            </Button>
          </div>
        </Form>
      </div>
    </main>
  );
}