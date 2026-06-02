const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function generateRemarks(glucose, haemoglobin, cholesterol) {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-3.5-flash",
    });

    const prompt = `
Glucose: ${glucose}
Haemoglobin: ${haemoglobin}
Cholesterol: ${cholesterol}

Give a short possible health risk prediction in one sentence.
`;

    const result = await model.generateContent(prompt);

    return result.response.text();
  } catch (error) {
    console.error("Gemini API Error:", error.message);

    return "AI prediction could not be generated. Please check health values manually.";
  }
}

module.exports = {
  generateRemarks,
};