const axios = require('axios');
const Candidate = require('../models/Candidate');

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;

exports.shortlistCandidates = async (req, res) => {
  try {
    const { jobDescription, requiredSkills, minExperience } = req.body;
    
    // Fetch all candidates to analyze
    const candidates = await Candidate.find();
    
    if (!candidates.length) {
      return res.status(400).json({ error: "No candidates available for shortlisting." });
    }

    if (!OPENROUTER_API_KEY) {
      return res.status(500).json({ error: "OpenRouter API Key is missing in environment." });
    }

    const candidateProfiles = candidates.map(c => 
      `ID: ${c._id}\nName: ${c.name}\nSkills: ${c.skills.join(', ')}\nExperience: ${c.experience} years\nBio: ${c.bio || 'N/A'}`
    ).join('\n\n---\n\n');

    const prompt = `
You are an expert technical recruiter. 
I have a job requirement and a list of candidates. 
Job Description: ${jobDescription || 'N/A'}
Required Skills: ${requiredSkills ? requiredSkills.join(', ') : 'N/A'}
Minimum Experience: ${minExperience || 0} years.

Candidates:
${candidateProfiles}

Analyze these candidates and rank the best fit candidates.
Return the result STRICTLY as a JSON array of objects, with each object having exactly these fields:
"candidateId" (the ID provided)
"score" (a number out of 100 representing AI score)
"explanation" (a brief 1-2 sentence explanation of WHY they fit or don't fit based on semantic matching, projects, and experience)
"suggestedInterviewFocus" (a short 1-sentence suggestion on what to ask them based on their profile)

Do not return any markdown text outside the JSON array. Output only valid JSON.
`;

    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "openai/gpt-5.2", // Note: fallback models like 'openai/gpt-3.5-turbo' can be used if gpt-5.2 doesn't exist
        messages: [
          { role: "system", content: "You output pure JSON arrays." },
          { role: "user", content: prompt }
        ]
      },
      {
        headers: {
          "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    let aiOutput = response.data.choices[0].message.content.trim();
    
    // Try to parse JSON safely if it includes markdown blocks
    if (aiOutput.startsWith('```json')) {
      aiOutput = aiOutput.replace(/```json/g, '').replace(/```/g, '').trim();
    }
    
    const parsedData = JSON.parse(aiOutput);

    // Merge AI result with candidate DB details
    const finalResult = parsedData.map(aiRes => {
      const dbCandidate = candidates.find(c => c._id.toString() === aiRes.candidateId);
      return {
        candidate: dbCandidate,
        aiScore: aiRes.score,
        aiExplanation: aiRes.explanation,
        suggestedInterviewFocus: aiRes.suggestedInterviewFocus
      };
    }).filter(res => res.candidate); // Filter out any mismatched IDs

    res.json(finalResult.sort((a, b) => b.aiScore - a.aiScore));
  } catch (error) {
    console.error("AI Shortlisting Error:", error.response?.data || error.message);
    res.status(500).json({ error: "Failed to generate AI shortlisting." });
  }
};

exports.generateQuestions = async (req, res) => {
  try {
    const { skills, role } = req.body;

    if (!OPENROUTER_API_KEY) {
      return res.status(500).json({ error: "OpenRouter API Key is missing in environment." });
    }

    const prompt = `
Generate interview questions for a candidate applying for the role of "${role || 'Software Engineer'}" 
who has the following skills: ${skills ? skills.join(', ') : 'General Programming'}.

Provide exactly:
- 2 Technical questions
- 2 Project-based questions
- 1 Scenario-based question

Return ONLY a JSON object with this format:
{
  "technical": ["q1", "q2"],
  "projectBased": ["q1", "q2"],
  "scenarioBased": ["q1"]
}
No other text.
`;

    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "openai/gpt-5.2", 
        messages: [
          { role: "system", content: "You output pure JSON objects." },
          { role: "user", content: prompt }
        ]
      },
      {
        headers: {
          "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    let aiOutput = response.data.choices[0].message.content.trim();
    
    if (aiOutput.startsWith('```json')) {
      aiOutput = aiOutput.replace(/```json/g, '').replace(/```/g, '').trim();
    }
    
    const parsedData = JSON.parse(aiOutput);
    res.json(parsedData);

  } catch (error) {
    console.error("AI Questions Error:", error.response?.data || error.message);
    res.status(500).json({ error: "Failed to generate interview questions." });
  }
};
