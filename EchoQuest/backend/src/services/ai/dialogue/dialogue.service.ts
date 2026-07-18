class DialogueService {

  buildDialogue(
    emotion:string
  ) {

    switch(emotion){

      case "frustrated":

        return
        "This mission is difficult. Let's do it together 🌱";

      case "happy":

        return
        "Amazing work explorer!";

      default:

       return "text";

    }

  }

}

export default
new DialogueService();