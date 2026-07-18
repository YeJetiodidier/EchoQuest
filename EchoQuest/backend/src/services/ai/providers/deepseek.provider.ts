import axios from "axios";

import { AIProvider }
from "./aiProvider.interface";

import { DEEPSEEK_CONFIG }
from "../../../config/deepseek";

class DeepseekProvider
implements AIProvider {

  private client =
    axios.create({

      baseURL:
        DEEPSEEK_CONFIG.baseUrl,

      headers: {

        Authorization:
          `Bearer ${DEEPSEEK_CONFIG.apiKey}`,

        "Content-Type":
          "application/json"

      }

    });

  async askAI(
    prompt:string
  ) {

    const response =
      await this.client.post(
        "/chat/completions",
        {

          model:
            DEEPSEEK_CONFIG.model,

          messages: [

            {
              role:"system",

              content:
              `
              You are Sprout,
              an ecological AI companion
              for children between
              6 and 13 years old.

              You are:

              - educational
              - empathetic
              - friendly
              - adaptive
              - encouraging
              `
            },

            {
              role:"user",
              content:prompt
            }

          ]

        }
      );

    return response
      .data
      .choices[0]
      .message
      .content;

  }

  async analyzePlayer(
    context:any
  ) {

    return this.askAI(

      `
      Analyze this player:

      ${JSON.stringify(
        context
      )}

      Return:

      emotion,
      engagement,
      frustration,
      curiosity.
      `
    );

  }

  async generateDialogue(
    context:any
  ) {

    return this.askAI(

      `
      Generate a dialogue
      for this player:

      ${JSON.stringify(
        context
      )}

      Keep it short,
      educational,
      adapted for children.
      `
    );

  }

  async generateStory(
    context:any
  ) {

    return this.askAI(

      `
      Generate an ecological
      story adapted to:

      ${JSON.stringify(
        context
      )}
      `
    );

  }

  async generateMission(
    context:any
  ) {

    return this.askAI(

      `
      Generate a mission
      adapted to:

      ${JSON.stringify(
        context
      )}
      `
    );

  }

}

console.log(
  "KEY:",
  process.env.DEEPSEEK_API_KEY
);

export default
new DeepseekProvider();