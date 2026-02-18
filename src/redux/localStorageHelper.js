const apiKey = "AIzaSyCQ-BGR4X8KsljF4oCWyAStA5QR5RiUSyU";

export const callGemini = async (userText) => {
  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: userText }],
            },
          ],
        }),
      }
    )
    const data = await res.json()
    console.log("Gemini raw response:", data); // 👈 debug ke liye

    return data.candidates[0].content.parts[0].text
  }

  catch (err) {
    console.error("error occured", err);
    return "Error: Unable to fetch response."
  }
}