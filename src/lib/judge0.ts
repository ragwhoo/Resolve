const RAPIDAPI_KEY = process.env.RAPIDAPI_KEY || "9c543ce567mshe6ffaa66c1d3d14p1e793ajsn5de347c39264";
const ONE_COMPILER_URL = "https://onecompiler-apis.p.rapidapi.com/api/v1/run";

const langMap: Record<string, { api: string; file: string }> = {
  java: { api: "java", file: "Main.java" },
  javascript: { api: "nodejs", file: "index.js" },
  python: { api: "python", file: "index.py" },
  cpp: { api: "cpp", file: "index.cpp" },
};

export async function executeCode(code: string, language: string, stdin: string = "") {
  const lang = langMap[language];
  if (!lang) {
    return { output: "", error: `Unsupported language: ${language}`, time: null };
  }

  try {
    const res = await fetch(ONE_COMPILER_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-rapidapi-host": "onecompiler-apis.p.rapidapi.com",
        "x-rapidapi-key": RAPIDAPI_KEY,
      },
      body: JSON.stringify({
        language: lang.api,
        stdin,
        files: [{ name: lang.file, content: code }],
      }),
    });

    if (!res.ok) {
      const msg = res.status === 401 || res.status === 403
        ? "RapidAPI auth failed. Check your RAPIDAPI_KEY in .env"
        : `OneCompiler API error: ${res.status}`;
      return { output: "", error: msg, time: null };
    }

    const result = await res.json();

    if (result.error) {
      return { output: result.stdout ?? "", error: result.error, time: result.executionTime ?? null };
    }

    return {
      output: result.stdout ?? "",
      error: result.stderr ?? "",
      time: result.executionTime ?? null,
    };
  } catch {
    return { output: "", error: "Failed to connect to OneCompiler API. Check your internet.", time: null };
  }
}
