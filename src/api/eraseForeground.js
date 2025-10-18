// erase_foreground.js

export const eraseForeground = async (
  apiKey,
  imageData = null,
  imageUrl = null,
  contentModeration = false
) => {
  const url = "https://engine.prod.bria-api.com/v1/erase_foreground";

  const headers = {
    api_token: apiKey,
    Accept: "application/json",
    "Content-Type": "application/json",
  };

  const data = {
    content_moderation: contentModeration,
  };

  if (imageUrl) {
    data["image_url"] = imageUrl;
  } else if (imageData) {
    // Assuming imageData is a File or Blob; convert to base64
    data["file"] = imageData;
  } else {
    throw new Error("Either imageData or imageUrl must be provided");
  }

  try {
    console.log(`Making request to: ${url}`);
    console.log("Headers:", headers);
    console.log("Data:", data);

    const response = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();

    console.log(`Response status: ${response.status}`);
    console.log("Response body:", result);

    return result;
  } catch (error) {
    throw new Error(`Erase foreground failed: ${error.message}`);
  }
};
