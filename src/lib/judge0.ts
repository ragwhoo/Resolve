const JUDGE0_URL = process.env.JUDGE0_URL || "http://localhost:2358";

const languageMap: Record<string, number> = {
  javascript: 63,
  python: 71,
  java: 62,
  cpp: 54,
};

export async function executeCode(code: string, language: string, stdin: string = "") {
  const langId = languageMap[language];
  if (!langId) {
    return { output: "", error: `Unsupported language: ${language}`, time: null };
  }

  let token: string;
  try {
    const res = await fetch(`${JUDGE0_URL}/submissions?base64_encoded=false&wait=false`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source_code: code,
        language_id: langId,
        stdin,
      }),
    });
    if (!res.ok) {
      return { output: "", error: `Judge0 submission failed: ${res.status}`, time: null };
    }
    const body = await res.json();
    token = body.token;
  } catch {
    return { output: "", error: "Failed to connect to Judge0", time: null };
  }

  const start = Date.now();
  while (Date.now() - start < 15000) {
    await new Promise((r) => setTimeout(r, 500));
    try {
      const res = await fetch(
        `${JUDGE0_URL}/submissions/${token}?base64_encoded=false`,
      );
      if (!res.ok) continue;
      const result = await res.json();

      if (result.status && result.status.id >= 3) {
        const time = result.time ? parseFloat(result.time) * 1000 : null;
        if (result.status.id >= 4) {
          return {
            output: result.stdout ?? "",
            error: result.stderr ?? result.compile_output ?? result.message ?? "Runtime error",
            time,
          };
        }
        return {
          output: result.stdout ?? "",
          error: "",
          time,
        };
      }
    } catch {
      continue;
    }
  }

  return { output: "", error: "Execution timed out", time: null };
}
