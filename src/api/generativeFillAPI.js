// generative_fill.js
export const generativeFill = async (
  apiKey,
  imageBase64,
  maskBase64,
  prompt,
  negativePrompt = null,
  numResults = 4,
  sync = false,
  seed = null,
  contentModeration = false,
  maskType = "manual"
) => {
  const url = "https://engine.prod.bria-api.com/v1/gen_fill";

  const headers = {
    api_token: apiKey,
    Accept: "application/json",
    "Content-Type": "application/json",
  };

  // Prepare request data
  const data = {
    file: imageBase64,
    mask_file: maskBase64,
    mask_type: maskType,
    prompt: prompt,
    num_results: numResults,
    sync: sync,
    content_moderation: contentModeration,
  };

  // Add optional parameters
  if (negativePrompt) {
    data["negative_prompt"] = negativePrompt;
  }
  if (seed !== null) {
    data["seed"] = seed;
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
    throw new Error(`Generative fill failed: ${error.message}`);
  }
};
