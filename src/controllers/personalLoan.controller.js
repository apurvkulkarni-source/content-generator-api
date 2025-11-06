const {
  PROMPT_REQ,
  SERVER_ISSUE,
  PROMPT_SUCCESS,
} = require("../../helper/response");
const main = require("../gemini_search/gemini");

const getPersonalLoanDescription = async (req, res) => {
  try {
    let initialPrompt = req?.body?.prompt;

    let prompt = `Generate a complete, authoritative blog post for a credit builder service targeting US citizens seeking quick personal loans. The article must focus on: 
    ${initialPrompt}. The output MUST be a single JSON object conforming strictly to the provided schema. Tone: Authoritative and reassuring. Content: Must provide accurate financial education and end with a strong call-to-action (CTA) regarding improving credit.`;

    if (prompt === "" || prompt === undefined || prompt === null) {
      res.status(200).send(PROMPT_REQ);
    }
    console.log("SENDING PROMPT TO GEMINI...");
    let promptResponse = await main(prompt);
    PROMPT_SUCCESS.msg = promptResponse;
    res.status(200).send(PROMPT_SUCCESS);
  } catch (error) {
    console.log("Err @getPersonalLoanDescription", error);
    res.status(500).send(SERVER_ISSUE);
  }
};

module.exports = { getPersonalLoanDescription };
