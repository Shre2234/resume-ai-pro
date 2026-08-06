import re

# Expand this list over time
KNOWN_SKILLS = [
    "python",
    "java",
    "c",
    "c++",
    "javascript",
    "typescript",
    "react",
    "node.js",
    "express",
    "mongodb",
    "mysql",
    "postgresql",
    "sql",
    "html",
    "css",
    "bootstrap",
    "tailwind",
    "fastapi",
    "django",
    "flask",
    "tensorflow",
    "pytorch",
    "keras",
    "scikit-learn",
    "machine learning",
    "deep learning",
    "artificial intelligence",
    "nlp",
    "opencv",
    "docker",
    "kubernetes",
    "aws",
    "azure",
    "gcp",
    "git",
    "github",
    "linux",
    "numpy",
    "pandas",
    "matplotlib",
    "seaborn",
]

def extract_skills(text):

    text = text.lower()

    found = []

    for skill in KNOWN_SKILLS:

        pattern = r"\b" + re.escape(skill) + r"\b"

        if re.search(pattern, text):
            found.append(skill.title())

    return sorted(list(set(found)))