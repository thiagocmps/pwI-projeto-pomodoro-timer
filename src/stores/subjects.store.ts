import { defineStore } from "pinia";

const API_URL = "http://localhost:3000";

export const useSubjectsStore = defineStore("subjects", {
  state: () => ({
    subjects: [],
    sessions: [],
    loading: false,
  }),

  actions: {
    async fetchSubjects() {
      this.subjects = await fetch(`${API_URL}/subjects`).then(r => r.json());
    },

    async fetchSessions() {
      this.sessions = await fetch(`${API_URL}/sessions`).then(r => r.json());
    },

    async addSubject(name: string) {
      const res = await fetch(`${API_URL}/subjects`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });

      const subject = await res.json();
      this.subjects.push(subject);
    },

    async addSession(subjectId: string, name: string, focusMinutes: number, breakMinutes: number, cycles: number) {
      const res = await fetch(`${API_URL}/sessions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subjectId,
          name,
          focusMinutes,
          breakMinutes,
          cycles,
        }),
      });

      const session = await res.json();
      this.sessions.push(session);
    },

    async deleteSubject(id: string) {
      await fetch(`${API_URL}/subjects/${id}`, {
        method: "DELETE",
      });
      this.subjects = this.subjects.filter(s => s.id !== id);
    },

    async deleteSession(id: string) {
      await fetch(`${API_URL}/sessions/${id}`, {
        method: "DELETE",
      });
      this.sessions = this.sessions.filter(s => s.id !== id);
    },
  },
});
