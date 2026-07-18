import { Router }
from "express";

import deepseek
from "../services/ai/providers/deepseek.provider";

const router =
  Router();

router.get(
  "/test",
  async (
    req,
    res
  ) => {

    try {

      const response =
        await deepseek
        .generateDialogue({

          player:
          "new player"

        });

      res.json({

        success:true,

        data:response

      });

    }

    catch(err:any){

      res.status(500)
      .json({

        success:false,

        error:
          err.message

      });

    }

  }
);

export default
router;