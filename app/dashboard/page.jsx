"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import AppShell from "../components/AppShell";

const defaultTasks = [
  {
    id: "9A",
    title: "Insulin Aspart (Novolog)",
    subtitle: "Patient: Robert Miller • Room 204-B",
    status: "Overdue 15m",
    statusColor: "#dc2626",
    done: false,
  },
  {
    id: "12B",
    title: "Warfarin (Coumadin) 5mg",
    subtitle: "Patient: Linda Thompson • Room 108",
    status: "Due in 45m",
    statusColor: "#047857",
    done: false,
  },
];

const defaultMessages = [
  {
    id: 1,
    type: "assistant",
    text: "Good morning, Dr. Chen. I've analyzed the overnight data. Ward B patient flow looks optimal, but I suggest reviewing Patient A102's recent potassium levels alongside their BP spike.",
  },
  {
    id: 2,
    type: "user",
    text: "Pull up lab results for A102 from the last 24 hours.",
  },
  {
    id: 3,
    type: "assistant",
    text: "Retrieving results... Potassium: 3.2 mEq/L (Low), Sodium: 138 mEq/L (Normal), BUN/Creatinine trending upward.",
  },
];

export default function DashboardPage() {
  const router = useRouter();

  const [tasks, setTasks] = useState(defaultTasks);
  const [messages, setMessages] = useState(defaultMessages);
  const [prompt, setPrompt] = useState("");

  useEffect(() => {
    const savedTasks = localStorage.getItem("smartward_dashboard_tasks");
    const savedMessages = localStorage.getItem("smartward_dashboard_ai");

    if (savedTasks) setTasks(JSON.parse(savedTasks));
    if (savedMessages) setMessages(JSON.parse(savedMessages));
  }, []);

  useEffect(() => {
    localStorage.setItem("smartward_dashboard_tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("smartward_dashboard_ai", JSON.stringify(messages));
  }, [messages]);

  const pendingMedications = useMemo(
    () => tasks.filter((task) => !task.done).length + 10,
    [tasks]
  );

  const overdueCount = useMemo(
    () =>
      tasks.filter(
        (task) => !task.done && task.status.toLowerCase().includes("overdue")
      ).length + 3,
    [tasks]
  );

  const markTaskDone = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, done: true, status: "Completed", statusColor: "#047857" }
          : task
      )
    );
  };

  const sendPrompt = () => {
    if (!prompt.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: "user",
      text: prompt,
    };

    const assistantMessage = {
      id: Date.now() + 1,
      type: "assistant",
      text: `AI Assistant: I have logged your request — "${prompt}". This can be connected to backend later for live hospital insights.`,
    };

    setMessages((prev) => [...prev, userMessage, assistantMessage]);
    setPrompt("");
  };

  const cardStyle = {
    background: "#ffffff",
    borderRadius: "28px",
    padding: "26px 22px",
    boxShadow: "0 10px 30px rgba(15, 23, 42, 0.04)",
  };

  const statCard = (accent, iconBg, title, value, rightText, badge) => ({
    background: "#ffffff",
    borderRadius: "26px",
    padding: "24px 22px 20px",
    minHeight: "176px",
    borderBottom: `4px solid ${accent}`,
    boxShadow: "0 10px 24px rgba(15, 23, 42, 0.04)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    iconBg,
    title,
    value,
    rightText,
    badge,
  });

  const statCards = [
    statCard("#1d4ed8", "#eef4ff", "Total Patients", "42", "↗ +2%", null),
    statCard("#047857", "#edf7f2", "Active Wards", "6", "Stable", null),
    statCard("#dc2626", "#fff1f1", "Critical Patients", "3", null, "URGENT"),
    statCard("#334155", "#eef2ff", "Pending Medications", `${pendingMedications}`, "Due Soon", null),
  ];

  return (
    <AppShell>
      <div
        style={{
          padding: "28px 34px 34px",
          background: "#f5f7fb",
          minHeight: "100vh",
          color: "#0f172a",
          fontFamily: "Inter, Arial, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "22px",
          }}
        >
          <div>
            <div
              style={{
                fontSize: "14px",
                letterSpacing: "3px",
                color: "#0b4aa2",
                fontWeight: 700,
                marginBottom: "8px",
              }}
            >
              MORNING ROUNDS OVERVIEW
            </div>
            <h1
              style={{
                fontSize: "62px",
                lineHeight: 1,
                margin: 0,
                fontWeight: 800,
                letterSpacing: "-1.5px",
              }}
            >
              Hospital Dashboard
            </h1>
          </div>

          <div
            style={{
              background: "#f8fafc",
              borderRadius: "20px",
              padding: "10px 18px",
              display: "flex",
              gap: "18px",
              alignItems: "center",
              color: "#475569",
              fontWeight: 600,
              boxShadow: "inset 0 0 0 1px #edf2f7",
            }}
          >
            <span>May 24, 2024</span>
            <span style={{ color: "#94a3b8" }}>08:45 AM</span>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
            gap: "22px",
            marginBottom: "26px",
          }}
        >
          {statCards.map((card) => (
            <div key={card.title} style={card}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div
                  style={{
                    width: "50px",
                    height: "50px",
                    borderRadius: "16px",
                    background: card.iconBg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "22px",
                  }}
                >
                  {card.title === "Total Patients" && "👥"}
                  {card.title === "Active Wards" && "🚪"}
                  {card.title === "Critical Patients" && "❗"}
                  {card.title === "Pending Medications" && "💊"}
                </div>

                {card.badge ? (
                  <span
                    style={{
                      background: "#dc2626",
                      color: "#fff",
                      fontSize: "13px",
                      fontWeight: 800,
                      padding: "8px 12px",
                      borderRadius: "999px",
                      height: "fit-content",
                    }}
                  >
                    {card.badge}
                  </span>
                ) : (
                  <span
                    style={{
                      color:
                        card.rightText === "Stable"
                          ? "#94a3b8"
                          : card.rightText === "Due Soon"
                          ? "#0f172a"
                          : "#047857",
                      fontWeight: 700,
                      fontSize: "14px",
                    }}
                  >
                    {card.rightText}
                  </span>
                )}
              </div>

              <div>
                <div
                  style={{
                    fontSize: "58px",
                    fontWeight: 800,
                    lineHeight: 1,
                    marginBottom: "8px",
                  }}
                >
                  {card.value}
                </div>
                <div
                  style={{
                    color: "#64748b",
                    fontSize: "18px",
                    fontWeight: 500,
                  }}
                >
                  {card.title}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.65fr 0.8fr",
            gap: "28px",
            alignItems: "start",
          }}
        >
          <div>
            <div
              style={{
                ...cardStyle,
                background: "#fff7f7",
                border: "1px solid #fecaca",
                marginBottom: "28px",
                padding: "22px 24px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  color: "#111827",
                  fontWeight: 800,
                  letterSpacing: "1px",
                  fontSize: "15px",
                  marginBottom: "18px",
                }}
              >
                <span style={{ color: "#dc2626", fontSize: "24px" }}>⚠️</span>
                CRITICAL CLINICAL ALERTS
              </div>

              <div
                style={{
                  background: "#ffffff",
                  borderRadius: "20px",
                  borderLeft: "4px solid #dc2626",
                  padding: "16px 18px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "20px",
                }}
              >
                <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
                  <div
                    style={{
                      width: "56px",
                      height: "56px",
                      borderRadius: "18px",
                      background: "#f1f5f9",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 800,
                      fontSize: "18px",
                      color: "#475569",
                    }}
                  >
                    A102
                  </div>

                  <div>
                    <div style={{ fontSize: "19px", fontWeight: 800, marginBottom: "6px" }}>
                      Patient A102 BP Critical High
                    </div>
                    <div style={{ color: "#dc2626", fontWeight: 700, fontSize: "16px" }}>
                      185/110 mmHg • Detected 4m ago
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => router.push("/patients/12345")}
                  style={{
                    border: "none",
                    background: "#dc2626",
                    color: "#fff",
                    borderRadius: "999px",
                    padding: "15px 24px",
                    fontSize: "15px",
                    fontWeight: 800,
                    cursor: "pointer",
                    minWidth: "126px",
                  }}
                >
                  Attend Now
                </button>
              </div>
            </div>

            <div style={{ marginBottom: "30px" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "16px",
                }}
              >
                <h2 style={{ margin: 0, fontSize: "22px", fontWeight: 800 }}>
                  Ward Occupancy
                </h2>

                <button
                  onClick={() => router.push("/wards")}
                  style={{
                    border: "none",
                    background: "transparent",
                    color: "#0b4aa2",
                    fontSize: "15px",
                    fontWeight: 800,
                    cursor: "pointer",
                  }}
                >
                  Manage Wards →
                </button>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "18px",
                }}
              >
                <div style={cardStyle}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: "18px",
                    }}
                  >
                    <div style={{ fontSize: "22px", fontWeight: 800 }}>Ward A: ICU</div>
                    <div
                      style={{
                        background: "#bbf7d0",
                        color: "#047857",
                        padding: "8px 14px",
                        borderRadius: "999px",
                        fontWeight: 800,
                      }}
                    >
                      88% Full
                    </div>
                  </div>

                  <div
                    style={{
                      height: "14px",
                      background: "#e2e8f0",
                      borderRadius: "999px",
                      overflow: "hidden",
                      marginBottom: "14px",
                    }}
                  >
                    <div
                      style={{
                        width: "88%",
                        height: "100%",
                        background: "#2563eb",
                      }}
                    />
                  </div>

                  <div style={{ color: "#64748b", fontSize: "15px" }}>
                    7 of 8 beds occupied
                  </div>
                </div>

                <div style={cardStyle}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: "18px",
                    }}
                  >
                    <div style={{ fontSize: "22px", fontWeight: 800 }}>
                      Ward B: Cardiology
                    </div>
                    <div
                      style={{
                        background: "#dbeafe",
                        color: "#2563eb",
                        padding: "8px 14px",
                        borderRadius: "999px",
                        fontWeight: 800,
                      }}
                    >
                      60% Full
                    </div>
                  </div>

                  <div
                    style={{
                      height: "14px",
                      background: "#e2e8f0",
                      borderRadius: "999px",
                      overflow: "hidden",
                      marginBottom: "14px",
                    }}
                  >
                    <div
                      style={{
                        width: "60%",
                        height: "100%",
                        background: "#60a5fa",
                      }}
                    />
                  </div>

                  <div style={{ color: "#64748b", fontSize: "15px" }}>
                    12 of 20 beds occupied
                  </div>
                </div>
              </div>
            </div>

            <div style={cardStyle}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "18px",
                }}
              >
                <h2 style={{ margin: 0, fontSize: "22px", fontWeight: 800 }}>
                  Medication Tasklist
                </h2>

                <div style={{ display: "flex", gap: "10px" }}>
                  <span
                    style={{
                      padding: "8px 12px",
                      borderRadius: "999px",
                      background: "#eef2ff",
                      color: "#64748b",
                      fontSize: "14px",
                      fontWeight: 700,
                    }}
                  >
                    Upcoming ({pendingMedications})
                  </span>
                  <span
                    style={{
                      padding: "8px 12px",
                      borderRadius: "999px",
                      background: "#fee2e2",
                      color: "#dc2626",
                      fontSize: "14px",
                      fontWeight: 700,
                    }}
                  >
                    Overdue ({overdueCount})
                  </span>
                </div>
              </div>

              <div style={{ display: "grid", gap: "18px" }}>
                {tasks.map((task) => (
                  <div
                    key={task.id}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "70px 1fr 160px 62px",
                      gap: "16px",
                      alignItems: "center",
                      padding: "10px 0",
                      opacity: task.done ? 0.65 : 1,
                    }}
                  >
                    <div
                      style={{
                        width: "48px",
                        height: "48px",
                        borderRadius: "14px",
                        background: "#eff6ff",
                        color: "#2563eb",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: 800,
                        fontSize: "18px",
                      }}
                    >
                      {task.id}
                    </div>

                    <div>
                      <div style={{ fontSize: "18px", fontWeight: 800, marginBottom: "4px" }}>
                        {task.title}
                      </div>
                      <div style={{ color: "#64748b", fontSize: "15px" }}>{task.subtitle}</div>
                    </div>

                    <div>
                      <div
                        style={{
                          color: "#94a3b8",
                          fontSize: "13px",
                          fontWeight: 700,
                          letterSpacing: "0.5px",
                          marginBottom: "4px",
                        }}
                      >
                        STATUS
                      </div>
                      <div
                        style={{
                          color: task.statusColor,
                          fontWeight: 800,
                          fontSize: "15px",
                        }}
                      >
                        {task.status}
                      </div>
                    </div>

                    <button
                      onClick={() => markTaskDone(task.id)}
                      disabled={task.done}
                      style={{
                        width: "50px",
                        height: "50px",
                        borderRadius: "50%",
                        border: "2px solid #cbd5e1",
                        background: task.done ? "#dcfce7" : "#fff",
                        color: task.done ? "#047857" : "#94a3b8",
                        fontSize: "22px",
                        fontWeight: 800,
                        cursor: task.done ? "default" : "pointer",
                      }}
                    >
                      ✓
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <div
              style={{
                background: "linear-gradient(180deg, #0b4aa2 0%, #063a86 100%)",
                borderRadius: "28px",
                padding: "22px",
                color: "#ffffff",
                boxShadow: "0 18px 35px rgba(11,74,162,0.18)",
                marginBottom: "24px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  marginBottom: "18px",
                }}
              >
                <div
                  style={{
                    width: "54px",
                    height: "54px",
                    borderRadius: "50%",
                    background: "rgba(255,255,255,0.12)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "24px",
                  }}
                >
                  🤖
                </div>
                <div>
                  <div style={{ fontSize: "18px", fontWeight: 800 }}>Ward Assistant</div>
                  <div
                    style={{
                      fontSize: "12px",
                      letterSpacing: "2px",
                      opacity: 0.8,
                      fontWeight: 700,
                    }}
                  >
                    CLINICAL AI ANALYSIS ACTIVE
                  </div>
                </div>
              </div>

              <div style={{ display: "grid", gap: "14px", marginBottom: "16px" }}>
                {messages.map((message) => (
                  <div
                    key={message.id}
                    style={{
                      background:
                        message.type === "assistant"
                          ? "rgba(255,255,255,0.10)"
                          : "#dbe4ff",
                      color: message.type === "assistant" ? "#ffffff" : "#0b4aa2",
                      borderRadius: "18px",
                      padding: "16px",
                      fontSize: "15px",
                      lineHeight: 1.55,
                    }}
                  >
                    {message.text}
                  </div>
                ))}
              </div>

              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  alignItems: "center",
                }}
              >
                <input
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && sendPrompt()}
                  placeholder="Ask about patients or tasks..."
                  style={{
                    flex: 1,
                    height: "54px",
                    borderRadius: "999px",
                    border: "1px solid rgba(255,255,255,0.18)",
                    background: "rgba(255,255,255,0.06)",
                    color: "#fff",
                    padding: "0 18px",
                    outline: "none",
                    fontSize: "15px",
                  }}
                />
                <button
                  onClick={sendPrompt}
                  style={{
                    width: "52px",
                    height: "52px",
                    borderRadius: "50%",
                    border: "none",
                    background: "#16a34a",
                    color: "#fff",
                    fontSize: "20px",
                    fontWeight: 800,
                    cursor: "pointer",
                  }}
                >
                  ➜
                </button>
              </div>
            </div>

            <div style={cardStyle}>
              <div
                style={{
                  fontSize: "14px",
                  fontWeight: 800,
                  letterSpacing: "3px",
                  color: "#334155",
                  marginBottom: "20px",
                }}
              >
                FACILITY VITALS
              </div>

              <div style={{ display: "grid", gap: "18px" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "18px",
                    color: "#334155",
                  }}
                >
                  <span>Lab Turnaround</span>
                  <strong style={{ color: "#0f172a" }}>42 min</strong>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "18px",
                    color: "#334155",
                  }}
                >
                  <span>Nurse-to-Patient</span>
                  <strong style={{ color: "#0f172a" }}>1:4</strong>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "18px",
                    color: "#334155",
                  }}
                >
                  <span>Staff on Duty</span>
                  <strong style={{ color: "#0f172a" }}>24</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}