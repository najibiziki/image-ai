export const createPackshot = async (
  apiKey,
  imageData, // can be base64 or URL
  backgroundColor = "#FFFFFF",
  sku = null,
  forceRmbg = false,
  contentModeration = false
) => {
  const url = "https://engine.prod.bria-api.com/v1/product/packshot";

  const headers = {
    api_token: apiKey,
    Accept: "application/json",
    "Content-Type": "application/json",
  };

  const isUrl = typeof imageData === "string" && imageData.startsWith("http");

  let data = {
    background_color: backgroundColor,
    force_rmbg: forceRmbg,
    content_moderation: contentModeration,
  };

  if (sku) {
    data["sku"] = sku;
  }

  // Handle file (base64 or URL) with appropriate key
  if (isUrl) {
    data["image_url"] = imageData; // Only if the API supports this
  } else {
    data["file"] = imageData;
  }

  try {
    console.log(`Making request to: ${url}`);
    console.log("Headers:", headers);
    console.log("Payload:", data);

    const response = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      throw new Error(
        `HTTP error! status: ${response.status}, body: ${errorBody}`
      );
    }

    const result = await response.json();

    console.log("Response body:", result);
    return result;
  } catch (error) {
    throw new Error(`Packshot creation failed: ${error.message}`);
  }
};
