export interface AIProvider {

  analyzePlayer(
    context: any
  ): Promise<any>;

  generateDialogue(
    context: any
  ): Promise<any>;

  generateStory(
    context: any
  ): Promise<any>;

  generateMission(
    context: any
  ): Promise<any>;

}