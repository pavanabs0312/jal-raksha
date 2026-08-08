function analyzeRisk(report) {
  let riskScore = 0;

  // ================================
  // SEVERITY SCORE
  // ================================

  switch (report.severity) {
    case "Low":
      riskScore += 1;
      break;

    case "Medium":
      riskScore += 2;
      break;

    case "High":
      riskScore += 3;
      break;

    case "Critical":
      riskScore += 5;
      break;

    default:
      riskScore += 0;
  }


  // ================================
  // HEALTH ISSUE SCORE
  // ================================

  switch (report.issueType) {
    case "Waterborne Disease":
      riskScore += 3;
      break;

    case "Food Poisoning":
      riskScore += 2;
      break;

    case "Infection":
      riskScore += 2;
      break;

    case "Respiratory Problem":
      riskScore += 2;
      break;

    case "Fever":
      riskScore += 1;
      break;

    default:
      riskScore += 0;
  }


  // ================================
  // RISK LEVEL
  // ================================

  let riskLevel = "Low";

  if (riskScore >= 7) {
    riskLevel = "Critical";
  } else if (riskScore >= 5) {
    riskLevel = "High";
  } else if (riskScore >= 3) {
    riskLevel = "Medium";
  } else {
    riskLevel = "Low";
  }


  // ================================
  // RETURN RESULT
  // ================================

  return {
    riskScore: riskScore,
    riskLevel: riskLevel
  };
}

export default analyzeRisk;