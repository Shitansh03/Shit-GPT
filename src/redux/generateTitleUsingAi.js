import { callGemini } from "./localStorageHelper";

const generateTitleUsingAi = async(userQuestion)=>{
  const prompt = `Generate a very short and meaningful title (max 6 words, no punctuation) for this question:\n"${userQuestion}"`;

  try{
    const title = await callGemini(prompt);
    console.log("Generated title:", result); // 👈 debug

    return title.trim();
  }
  catch(error){
    console.error("Title generation failed, using fallback:", error);
    
    return userQuestion.split(" ").slice(0,5).join(" ")
  }

}
export default generateTitleUsingAi