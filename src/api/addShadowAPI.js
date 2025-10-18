// add_shadow.js

export const addShadow = async (
  apiKey,
  imageData = null,
  imageUrl = null,
  shadowType = "regular",
  backgroundColor = null,
  shadowColor = "#000000",
  shadowOffset = [0, 15],
  shadowIntensity = 60,
  shadowBlur = null,
  shadowWidth = null,
  shadowHeight = 70,
  sku = null,
  forceRmbg = false,
  contentModeration = false
) => {
  const url = "https://engine.prod.bria-api.com/v1/product/shadow";

  const headers = {
    api_token: apiKey,
    Accept: "application/json",
    "Content-Type": "application/json",
  };

  // Prepare request data
  let data = {
    shadow_type: shadowType,
    shadow_color: shadowColor,
    shadow_intensity: shadowIntensity,
    force_rmbg: forceRmbg,
    content_moderation: contentModeration,
    shadow_offset: shadowOffset,
  };

  // Add image data
  if (imageUrl) {
    data["image_url"] = imageUrl;
  } else if (imageData) {
    data["file"] = imageData;
  } else {
    throw new Error("Either imageData or imageUrl must be provided");
  }

  // Add optional parameters
  if (backgroundColor) {
    data["background_color"] = backgroundColor;
  }
  if (shadowBlur !== null) {
    data["shadow_blur"] = shadowBlur;
  }
  if (shadowWidth !== null) {
    data["shadow_width"] = shadowWidth;
  }
  if (shadowHeight !== null) {
    data["shadow_height"] = shadowHeight;
  }
  if (sku) {
    data["sku"] = sku;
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
    throw new Error(`Shadow addition failed: ${error.message}`);
  }
};
