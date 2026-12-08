const KEYS = {
  leads: "gb_leads",
  users: "gb_users",
  session: "gb_session",
};

const parse = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
  } catch {
    return fallback;
  }
};

export const storage = {
  // Leads
  getLeads: () => parse(KEYS.leads, []),
  addLead: (lead) => {
    const leads = storage.getLeads();
    leads.unshift(lead);
    localStorage.setItem(KEYS.leads, JSON.stringify(leads));
  },
  updateLead: (id, updates) => {
    const leads = storage.getLeads().map((l) => (l.id === id ? { ...l, ...updates } : l));
    localStorage.setItem(KEYS.leads, JSON.stringify(leads));
    return leads;
  },
  deleteLead: (id) => {
    const leads = storage.getLeads().filter((l) => l.id !== id);
    localStorage.setItem(KEYS.leads, JSON.stringify(leads));
    return leads;
  },

  // Users
  getUsers: () => parse(KEYS.users, []),
  addUser: (user) => {
    const users = storage.getUsers();
    users.push(user);
    localStorage.setItem(KEYS.users, JSON.stringify(users));
  },

  // Session
  getSession: () => parse(KEYS.session, null),
  setSession: (user) => localStorage.setItem(KEYS.session, JSON.stringify(user)),
  clearSession: () => localStorage.removeItem(KEYS.session),
};
