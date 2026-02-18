const API_URL = import.meta.env.VITE_API_URL;

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const api = {
  register: async (data: any) => {
    const res = await fetch(`${API_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return res.json();
  },

  login: async (data: any) => {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return res.json();
  },

  me: async () => {
    const res = await fetch(`${API_URL}/auth/me`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  settings: async () => {
    const res = await fetch(`${API_URL}/settings`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  updateSettings: async (data: any) => {
    const res = await fetch(`${API_URL}/settings`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeaders(),
      },
      body: JSON.stringify(data),
    });
    return res.json();
  },

  profile: async () => {
    const res = await fetch(`${API_URL}/auth/me`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  libraryStats: async () => {
    const res = await fetch(`${API_URL}/profile/stats`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  updateProfile: async (formData: FormData) => {
    const res = await fetch(`${API_URL}/user/profile`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: formData,
    });

    return res.json();
  },

  changePassword: async (data: any) => {
    const res = await fetch(`${API_URL}/auth/change-password`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeaders(),
      },
      body: JSON.stringify(data),
    });

    return res.json();
  },

  addSong: async (formData: FormData) => {
    const res = await fetch(`${API_URL}/songs`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: formData,
    });

    return res.json();
  },

  getSongs: async () => {
    const res = await fetch(`${API_URL}/songs`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });

    return res.json();
  },

  deleteSong: async (id: string) => {
    const res = await fetch(`${API_URL}/songs/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });

    return res.json();
  },

  updateSong: async (id: string, formData: FormData) => {
    const res = await fetch(`${API_URL}/songs/${id}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
        // ❌ DO NOT set Content-Type manually when using FormData
      },
      body: formData,
    });

    return res.json();
  },

  /* ================= FAVORITES ================= */

  likeSong: async (songId: string) => {
    const res = await fetch(`${API_URL}/favorites`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify({ songId }),
    });

    return res.json();
  },

  unlikeSong: async (songId: string) => {
    const res = await fetch(`${API_URL}/favorites`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify({ songId }),
    });

    return res.json();
  },

  getFavorites: async () => {
    const res = await fetch(`${API_URL}/favorites`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });

    return res.json();
  },

  /* ================= PLAYLISTS ================= */

  createPlaylist: async (data: {
    name: string;
    color: string;
    description?: string;
  }) => {
    const res = await fetch(`${API_URL}/playlists`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify(data),
    });

    return res.json();
  },

  getPlaylists: async () => {
    const res = await fetch(`${API_URL}/playlists`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });

    return res.json();
  },

  addSongToPlaylist: async (playlistId: string, songId: string) => {
    const res = await fetch(`${API_URL}/playlists/add-song`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify({ playlistId, songId }),
    });

    return res.json();
  },

  removeSongFromPlaylist: async (playlistId: string, songId: string) => {
    const res = await fetch(`${API_URL}/playlists/remove-song`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify({ playlistId, songId }),
    });

    return res.json();
  },

  deletePlaylist: async (id: string) => {
    const res = await fetch(`${API_URL}/playlists/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });

    return res.json();
  },

  /* ================= PLAY HISTORY ================= */

  addPlayHistory: async (songId: string) => {
    const res = await fetch(`${API_URL}/history`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeaders(),
      },
      body: JSON.stringify({ songId }),
    });

    if (!res.ok) {
      throw new Error("Failed to update play history");
    }

    return res.json();
  },

  getPlayHistory: async () => {
    const res = await fetch(`${API_URL}/history`, {
      headers: getAuthHeaders(),
    });

    if (!res.ok) {
      throw new Error("Failed to fetch play history");
    }

    return res.json();
  },
};
