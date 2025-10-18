// generate_hd_image.js

export const generateHdImage = async (
  prompt,
  apiKey,
  modelVersion = "2.2",
  numResults = 1,
  aspectRatio = "1:1",
  sync = true,
  seed = null,
  negativePrompt = "",
  stepsNum = null,
  textGuidanceScale = null,
  medium = null,
  promptEnhancement = false,
  enhanceImage = false,
  contentModeration = false,
  ipSignal = false
) => {
  if (!prompt) {
    throw new Error("Prompt is required for image generation");
  }

  // Build request data with only provided parameters
  let data = {
    prompt: prompt,
    num_results: Math.max(1, Math.min(numResults, 4)),
    sync: sync,
    negative_prompt: negativePrompt,
  };

  // Add optional parameters only if they have valid values
  if (aspectRatio) {
    data["aspect_ratio"] = aspectRatio;
  }
  if (seed !== null) {
    data["seed"] = seed;
  }
  if (stepsNum !== null) {
    data["steps_num"] = Math.max(20, Math.min(stepsNum, 50));
  }
  if (textGuidanceScale !== null) {
    data["text_guidance_scale"] = Math.max(
      1.0,
      Math.min(textGuidanceScale, 10.0)
    );
  }
  if (medium) {
    data["medium"] = medium;
  }
  if (promptEnhancement) {
    data["prompt_enhancement"] = promptEnhancement;
  }
  if (enhanceImage) {
    data["enhance_image"] = enhanceImage;
  }
  if (contentModeration) {
    data["content_moderation"] = contentModeration;
  }
  if (ipSignal) {
    data["ip_signal"] = ipSignal;
  }

  const url = `https://engine.prod.bria-api.com/v1/text-to-image/hd/${modelVersion}`;
  const headers = {
    api_token: apiKey,
    Accept: "application/json",
    "Content-Type": "application/json",
  };

  try {
    console.log(`Making request to: ${url}`);
    console.log("Headers:", headers);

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
    throw new Error(`HD image generation failed: ${error.message}`);
  }
};
