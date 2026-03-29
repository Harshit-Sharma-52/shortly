export async function shortenUrl(originalUrl) {
  const endpoint = `https://is.gd/create.php?format=json&url=${encodeURIComponent(originalUrl)}`;
  const response = await fetch(endpoint);

  if (!response.ok) {
    throw new Error("Network error while shortening URL");
  }

  const data = await response.json();

  if (data.errorcode) {
    throw new Error(data.errormessage || "Failed to shorten URL");
  }

  return {
    originalUrl,
    shortUrl: data.shorturl,
  };
}
