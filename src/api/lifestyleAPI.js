// lifestyleAPI.js

export const lifestyleShotByText = async ({
  apiKey,
  base64,
  scenePrompt,
  placement_type = "original",
  num_results = 4,
  sync = false,
  fast = true,
  optimize_description = true,
  original_quality = false,
  exclude_elements = null,
  shot_size = [1000, 1000],
  manual_placement_selection = ["upper_left"],
  padding_values = [0, 0, 0, 0],
  foreground_image_size = null,
  foreground_image_location = null,
  force_rmbg = false,
  content_moderation = false,
  sku = null,
}) => {
  const url =
    "https://engine.prod.bria-api.com/v1/product/lifestyle_shot_by_text";

  const headers = {
    api_token: apiKey,
    Accept: "application/json",
    "Content-Type": "application/json",
  };

  // Build request payload
  let data = {
    file: base64,
    scene_description: scenePrompt,
    placement_type,
    num_results,
    sync,
    fast,
    optimize_description,
    original_quality,
    force_rmbg,
    content_moderation,
  };

  if (exclude_elements && !fast) {
    data["exclude_elements"] = exclude_elements;
  }

  if (
    ["automatic", "manual_placement", "custom_coordinates"].includes(
      placement_type
    )
  ) {
    data["shot_size"] = shot_size;
  }

  if (placement_type === "manual_placement") {
    data["manual_placement_selection"] = manual_placement_selection;
  }

  if (placement_type === "manual_padding") {
    data["padding_values"] = padding_values;
  }

  if (placement_type === "custom_coordinates") {
    if (foreground_image_size) {
      data["foreground_image_size"] = foreground_image_size;
    }
    if (foreground_image_location) {
      data["foreground_image_location"] = foreground_image_location;
    }
  }

  if (sku) {
    data["sku"] = sku;
  }

  try {
    const response = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    throw new Error(`Lifestyle shot generation failed: ${error.message}`);
  }
};

export const lifestyleShotByImage = async ({
  apiKey,
  base64,
  refBase64,
  placement_type = "original",
  num_results = 4,
  sync = false,
  original_quality = false,
  shot_size = [1000, 1000],
  manual_placement_selection = ["upper_left"],
  padding_values = [0, 0, 0, 0],
  foreground_image_size = null,
  foreground_image_location = null,
  force_rmbg = false,
  content_moderation = false,
  sku = null,
  enhance_ref_image = true,
  ref_image_influence = 1.0,
}) => {
  const url =
    "https://engine.prod.bria-api.com/v1/product/lifestyle_shot_by_image";

  const headers = {
    api_token: apiKey,
    Accept: "application/json",
    "Content-Type": "application/json",
  };

  let data = {
    file: base64,
    ref_image_file: refBase64,
    placement_type,
    num_results,
    sync,
    original_quality,
    force_rmbg,
    content_moderation,
    enhance_ref_image,
    ref_image_influence,
  };

  if (
    ["automatic", "manual_placement", "custom_coordinates"].includes(
      placement_type
    )
  ) {
    data["shot_size"] = shot_size;
  }

  if (placement_type === "manual_placement") {
    data["manual_placement_selection"] = manual_placement_selection;
  }

  if (placement_type === "manual_padding") {
    data["padding_values"] = padding_values;
  }

  if (placement_type === "custom_coordinates") {
    if (foreground_image_size) {
      data["foreground_image_size"] = foreground_image_size;
    }
    if (foreground_image_location) {
      data["foreground_image_location"] = foreground_image_location;
    }
  }

  if (sku) {
    data["sku"] = sku;
  }

  try {
    const response = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(data),
    });
    console.log(response);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    throw new Error(`Lifestyle shot generation failed: ${error.message}`);
  }
};
