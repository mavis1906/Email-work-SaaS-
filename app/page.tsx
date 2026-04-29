"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [leads, setLeads] = useState<any[]>([]);
  const [form, setForm] = useState({
    company: "",
    email: "",
    notes: ""
  });

  useEffect(() => {
    fetchLeads();
  }, []);

  async function fetchLeads() {
    const res = await fetch("/api/leads");
    const data = await res.json();
    setLeads(data || []);
  }

  async function addLead() {
    await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    setForm({ company: "", email: "", notes: "" });
    fetchLeads();
  }

  async function sendEmail(lead: any) {
    await fetch("/api/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: lead.email,
        subject: `Quick idea for ${lead.company}`,
        message: `Hi ${lead.company}, I would love to collaborate.`,
        id: lead.id
      })
    });

    fetchLeads();
  }

  return (
    <div style={{padding: "40px"}}>
      <h1>ProjectReach</h1>

      <h2>Add Lead</h2>
      <input
        placeholder="Company"
        value={form.company}
        onChange={(e) =>
          setForm({ ...form, company: e.target.value })
        }
      />
      <input
        placeholder="Email"
        value={form.email}
        onChange={(e) =>
          setForm({ ...form, email: e.target.value })
        }
      />
      <input
        placeholder="Notes"
        value={form.notes}
        onChange={(e) =>
          setForm({ ...form, notes: e.target.value })
        }
      />
      <button onClick={addLead}>Add</button>

      <h2>Leads</h2>
      {leads.map((lead) => (
        <div key={lead.id}>
          {lead.company} — {lead.email} — {lead.status}
          <button onClick={() => sendEmail(lead)}>Send</button>
        </div>
      ))}
    </div>
  );
}