export async function shortenUrl(url) {
  const response = await fetch("https://cleanuri.com/api/v1/shorten", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({ url }).toString(),
  });

  const data = await response.json();

  if (!response.ok || data.error) {
    throw new Error(data.error || "Something went wrong. Please try again.");
  }

  return {
    originalUrl: url,
    shortUrl: data.result_url,
  };
}