const {
  PROMPT_REQ,
  SERVER_ISSUE,
  PROMPT_SUCCESS,
} = require("../../helper/response");
const main = require("../gemini_search/gemini");

const getUniversityDescription = async (req, res) => {
  try {
    let prompt = req?.body?.prompt;
    if (prompt === "" || prompt === undefined || prompt === null) {
      res.status(200).send(PROMPT_REQ);
    }
    console.log("SENDING PROMPT TO GEMINI...");
    let promptResponse = await main(prompt);
    PROMPT_SUCCESS.msg = promptResponse;
    res.status(200).send(PROMPT_SUCCESS);
  } catch (error) {
    console.log("Err @getUniversityDescription", error);
    res.status(500).send(SERVER_ISSUE);
  }
};

module.exports = { getUniversityDescription };
