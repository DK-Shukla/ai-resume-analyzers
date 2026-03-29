export function matchSkills(resumeText, dataset) {
  const text = resumeText.toLowerCase();

  // 1. Extract Skills
  const userSkills = [];
  const skillDistribution = {
    Programming: 0,
    Core: 0,
    Cloud: 0,
    Tools: 0,
    Data: 0
  };

  let totalSkillsMatched = 0;

  for (const [category, skills] of Object.entries(dataset.categories)) {
    skillDistribution[category] = 0;
    skills.forEach(skill => {
      // Basic exact text matching (could be improved with regex \b boundaries)
      const regex = new RegExp(`\\b${skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
      if (regex.test(text)) {
        if (!userSkills.includes(skill)) {
          userSkills.push(skill);
        }
        skillDistribution[category] += 1;
        totalSkillsMatched += 1;
      }
    });
  }

  // 2. Format chart data
  const pieChartData = Object.entries(skillDistribution).map(([name, value]) => ({
    name,
    value: totalSkillsMatched > 0 ? Math.round((value / totalSkillsMatched) * 100) : 0
  }));

  const strengthsData = Object.entries(skillDistribution).map(([name, value]) => ({
    category: name,
    count: value
  }));

  // 3. Match against companies
  const companyMatches = dataset.roles.map(roleObj => {
    const required = roleObj.requiredSkills;
    const matched = required.filter(s => userSkills.includes(s));
    const missing = required.filter(s => !userSkills.includes(s));
    
    const matchPercentage = required.length > 0 
      ? Math.round((matched.length / required.length) * 100) 
      : 0;

    return {
      company: roleObj.company,
      role: roleObj.role,
      matchPercentage,
      matchedSkills: matched,
      missingSkills: missing
    };
  });

  // Sort descending by match percentage
  companyMatches.sort((a, b) => b.matchPercentage - a.matchPercentage);
  const topMatches = companyMatches.slice(0, 3);

  return {
    userSkills,
    pieChartData,
    strengthsData,
    topMatches
  };
}
