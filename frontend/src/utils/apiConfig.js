const apiUrl = import.meta.env.VITE_API_URL;

if (!apiUrl) {
  throw new Error(
    "VITE_API_URL is not set. Add it to your Render static site's environment variables and redeploy.",
  );
}

export const API_BASE_URL = apiUrl;
export const API_ROOT = `${API_BASE_URL}/api`;