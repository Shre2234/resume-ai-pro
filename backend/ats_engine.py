def calculate_ats(resume_skills):
    # Skills expected for a Software/AI Engineer
    required_skills = [
        "Python",
        "SQL",
        "Git",
        "GitHub",
        "FastAPI",
        "React",
        "Docker",
        "MongoDB",
        "PostgreSQL",
        "AWS",
        "Machine Learning",
        "TensorFlow",
        "Scikit-Learn",
        "NumPy",
        "Pandas",
    ]

    # Make comparison case-insensitive
    resume_lower = {skill.lower(): skill for skill in resume_skills}

    matched = []
    missing = []

    for skill in required_skills:
        if skill.lower() in resume_lower:
            matched.append(skill)
        else:
            missing.append(skill)

    ats_score = round((len(matched) / len(required_skills)) * 100)

    recommendations = []

    if missing:
        recommendations.append(
            "Consider learning: " + ", ".join(missing[:5])
        )

    recommendations.extend([
        "Add quantified achievements.",
        "Include more project descriptions.",
        "Highlight measurable impact.",
    ])

    return {
        "ats_score": ats_score,
        "matched_skills": matched,
        "missing_skills": missing,
        "recommendations": recommendations,
    }