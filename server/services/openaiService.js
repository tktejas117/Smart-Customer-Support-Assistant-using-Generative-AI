export const analyzeTicket = async (description) => {
  try {
    let sentiment = "neutral";
    let priority = "medium";

    const text = description.toLowerCase();

    if (
      text.includes("refund") ||
      text.includes("deducted") ||
      text.includes("charged") ||
      text.includes("angry")
    ) {
      sentiment = "angry";
      priority = "high";
    }

    if (
      text.includes("slow") ||
      text.includes("bug") ||
      text.includes("issue")
    ) {
      priority = "medium";
    }

    if (
      text.includes("feature") ||
      text.includes("suggestion")
    ) {
      priority = "low";
      sentiment = "positive";
    }

    return {
      summary: `Customer issue regarding: ${description.slice(0, 60)}...`,
      sentiment,
      priority,
      suggested_reply:
        "Thank you for contacting support. Our team is reviewing your issue and will respond shortly.",
    };
  } catch (error) {
    console.error("Mock AI Error:", error);

    return {
      summary: "Unable to analyze ticket.",
      sentiment: "neutral",
      priority: "medium",
      suggested_reply: "Please try again later.",
    };
  }
};