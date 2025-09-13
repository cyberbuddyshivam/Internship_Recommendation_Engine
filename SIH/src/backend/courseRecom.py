import numpy as np
from sklearn.metrics.pairwise import cosine_similarity
import re

# --- 1. Master Skill List ---
# This is the consistent, ordered "template" of all 29 unique skills.
# All vectors will be based on this list to ensure they are comparable.
all_skills = [
    'API Design (REST)', 'Cloud ML Services', 'Cloud Platforms (AWS/Azure)',
    'Data Wrangling', 'Docker/Kubernetes', 'Excel Proficiency',
    'Frameworks (React/Angular)', 'HTML/CSS/JavaScript',
    'Infrastructure as Code (Terraform)', 'Linux', 'Linux/Windows OS',
    'ML Frameworks (TensorFlow)', 'MS Office', 'Machine Learning',
    'Model Deployment (Docker)', 'Networking Concepts', 'PowerPoint', 'Python',
    'Python/Java/Node.js', 'Python/R', 'Responsive Design', 'SQL',
    'SQL/NoSQL Databases', 'Scripting (Bash/Python)', 'Scripting (Python)',
    'Security Tools', 'Statistics', 'Technical Documentation',
    'Version Control (Git)'
]

# --- 2. Skills and Weights for Each Internship ---
# Each role's skills are now in a dictionary with an assigned weight from 1 (least) to 5 (most important).
backend_skills = {
    'Python/Java/Node.js': 5,
    'SQL/NoSQL Databases': 5,
    'API Design (REST)': 4,
    'Version Control (Git)': 3,
    'Technical Documentation': 2
}

frontend_skills = {
    'HTML/CSS/JavaScript': 5,
    'Frameworks (React/Angular)': 5,
    'Responsive Design': 4,
    'Version Control (Git)': 3
}

data_science_skills = {
    'Python/R': 5,
    'Machine Learning': 5,
    'Statistics': 5,
    'SQL': 4,
    'Data Wrangling': 4,
    'Excel Proficiency': 3,
    'MS Office': 2,
    'PowerPoint': 1
}

ml_engineering_skills = {
    'Python': 5,
    'ML Frameworks (TensorFlow)': 5,
    'Model Deployment (Docker)': 5,
    'Cloud ML Services': 4,
    'Excel Proficiency': 2,
    'MS Office': 1,
    'PowerPoint': 1
}

cloud_engineering_skills = {
    'Cloud Platforms (AWS/Azure)': 5,
    'Infrastructure as Code (Terraform)': 5,
    'Docker/Kubernetes': 5,
    'Linux': 4,
    'Scripting (Bash/Python)': 4
}

cyber_security_skills = {
    'Security Tools': 5,
    'Networking Concepts': 5,
    'Linux/Windows OS': 4,
    'Scripting (Python)': 4,
    'MS Office': 2,
    'Excel Proficiency': 2,
    'PowerPoint': 1
}
nptel_courses = {
    'API Design': 'https://nptel.ac.in/courses/106105182',
    'AWS': 'https://nptel.ac.in/courses/106105167',
    'Angular': 'No course found',
    'Azure': 'https://nptel.ac.in/courses/106105167',
    'Bash': 'https://nptel.ac.in/courses/117106113',
    'CSS': 'https://nptel.ac.in/courses/106106156',
    'Cloud ML Services': 'https://nptel.ac.in/courses/106105225',
    'Cloud Platforms': 'https://nptel.ac.in/courses/106105167',
    'Data Wrangling': 'https://nptel.ac.in/courses/106106179',
    'Docker': 'https://nptel.ac.in/courses/106105225',
    'Excel Proficiency': 'No course found',
    'Frameworks': 'https://nptel.ac.in/courses/106105182',
    'Git': 'https://nptel.ac.in/courses/106106156',
    'HTML': 'https://nptel.ac.in/courses/106106156',
    'Infrastructure as Code': 'https://nptel.ac.in/courses/106105167',
    'Java': 'https://nptel.ac.in/courses/106105191',
    'JavaScript': 'https://nptel.ac.in/courses/106106156',
    'Kubernetes': 'https://nptel.ac.in/courses/106105167',
    'Linux': 'https://nptel.ac.in/courses/117106113',
    'ML Frameworks': 'https://nptel.ac.in/courses/106106184',
    'MS Office': 'No course found',
    'Machine Learning': 'https://nptel.ac.in/courses/106106139',
    'Model Deployment': 'https://nptel.ac.in/courses/106106213',
    'Networking Concepts': 'https://nptel.ac.in/courses/106105183',
    'NoSQL Databases': 'https://nptel.ac.in/courses/106106157',
    'Node.js': 'No course found',
    'PowerPoint': 'No course found',
    'Python': 'https://nptel.ac.in/courses/106106182',
    'R': 'https://nptel.ac.in/courses/110106064',
    'REST': 'https://nptel.ac.in/courses/106106156',
    'React': 'No course found',
    'Responsive Design': 'https://nptel.ac.in/courses/106106177',
    'SQL': 'https://nptel.ac.in/courses/106105175',
    'Scripting': 'https://nptel.ac.in/courses/106106182',
    'Security Tools': 'https://nptel.ac.in/courses/106106129',
    'Statistics': 'https://nptel.ac.in/courses/111105090',
    'Technical Documentation': 'https://nptel.ac.in/courses/109104031',
    'TensorFlow': 'https://nptel.ac.in/courses/106106184',
    'Terraform': 'No course found',
    'Version Control': 'https://nptel.ac.in/courses/106105182',
    'Windows OS': 'No course found'
}
# --- 1. Import Data ---
# Import skill dictionaries from 'internship_vectors.py'.
try:
    from internship_vectors import (
        backend_skills, frontend_skills, data_science_skills,
        ml_engineering_skills, cloud_engineering_skills, cyber_security_skills
    )
except ImportError:
    print("Error: Could not find 'internship_vectors.py'. Please ensure it's in the same directory.")
    exit()

# EDITED: Import the course dictionary with improved error handling.
try:
    # This requires your course file to be named 'course_list.py'
    from course_list import nptel_courses
except ImportError:
    # This error message will now stop the script and explain the problem clearly.
    print("\n" + "=" * 80)
    print("FATAL ERROR: Could not import course data from 'course_list.py'.")
    print("Please ensure the file is named exactly 'course_list.py' (with an underscore, not a space)")
    print("and that it is in the same directory as this script.")
    print("=" * 80 + "\n")
    exit()  # Exit the script immediately to prevent incorrect output.

# Organize the internship data into a single dictionary for processing.
all_internships_raw = {
    "Backend Developer": backend_skills,
    "Frontend Developer": frontend_skills,
    "Data Science Intern": data_science_skills,
    "Machine Learning Engineering Intern": ml_engineering_skills,
    "Cloud Engineering Intern": cloud_engineering_skills,
    "Cyber Security Intern": cyber_security_skills
}


# --- 2. Helper Functions ---
def parse_skills(skill_string):
    """Parses a complex skill string into a list of individual, granular skills."""
    parens_content = re.findall(r'\((.*?)\)', skill_string)
    main_skill = re.sub(r'\(.*?\)', '', skill_string).strip()
    skills = []
    if main_skill:
        skills.extend([s.strip() for s in main_skill.split('/')])
    for content in parens_content:
        skills.extend([s.strip() for s in content.split('/')])
    return list(set(skills))


def create_granular_vector(raw_skills_dict, master_skill_list):
    """Creates a weighted vector based on the granular master skill list."""
    vector = np.zeros(len(master_skill_list))
    for skill_string, weight in raw_skills_dict.items():
        for skill in parse_skills(skill_string):
            if skill in master_skill_list:
                index = master_skill_list.index(skill)
                vector[index] = weight
    return vector


# --- 3. Process Data and Create Vectors ---
# Build the master list of all unique granular skills.
granular_skills_set = set()
for internship_skills in all_internships_raw.values():
    for skill_string in internship_skills.keys():
        granular_skills_set.update(parse_skills(skill_string))
all_skills_granular = sorted(list(granular_skills_set))

# Create the final granular vectors for each internship.
internship_vectors_granular = {
    name: create_granular_vector(raw_skills, all_skills_granular)
    for name, raw_skills in all_internships_raw.items()
}

# --- 4. User Input and Similarity Calculation ---
internship_names = list(internship_vectors_granular.keys())
print("--- Internship Role Selector ---")
for i, name in enumerate(internship_names):
    print(f"[{i + 1}] {name}")

# Get and validate user input.
selected_index = -1
while True:
    try:
        choice = int(input("\nPlease select your internship field (enter a number 1-6): "))
        if 1 <= choice <= len(internship_names):
            selected_index = choice - 1
            break
        else:
            print("Invalid number. Please enter a number between 1 and 6.")
    except ValueError:
        print("Invalid input. Please enter a number.")

# Calculate, sort, and display the match scores.
selected_name = internship_names[selected_index]
selected_vector = internship_vectors_granular[selected_name]

print("\n" + "=" * 50)
print(f"--- Match Scores for '{selected_name}' ---")
print("A higher score means a closer skillset match.\n")

results = []
for name, vector in internship_vectors_granular.items():
    if name != selected_name:
        score = cosine_similarity(selected_vector.reshape(1, -1), vector.reshape(1, -1))[0][0]
        results.append((name, score))

results.sort(key=lambda x: x[1], reverse=True)
for name, score in results:
    print(f"{name:<35}: {score:.4f}")

# --- 5. Skill Gap Analysis with Course Recommendations ---
if results:
    top_match_name = results[0][0]
    top_match_vector = internship_vectors_granular[top_match_name]

    print("\n" + "=" * 50)
    print(f"--- Skill Gap Analysis for '{top_match_name}' ---")
    print("To transition, focus on these skills (sorted by importance):\n")

    skill_gap = []
    for i, skill_name in enumerate(all_skills_granular):
        if top_match_vector[i] > 0 and selected_vector[i] == 0:
            skill_gap.append((skill_name, top_match_vector[i]))

    skill_gap.sort(key=lambda x: x[1], reverse=True)

    if not skill_gap:
        print("No skill gaps found! Your skillset is a great match for this role.")
    else:
        for skill, weight in skill_gap:
            # Get the course link from the imported dictionary.
            # .get() safely handles cases where a skill might not be in the course list.
            course_link = nptel_courses.get(skill, "No course found")

            # Print the skill and its importance.
            print(f"- {skill} (Importance: {int(weight)}/5)")

            # Print the recommended course if a valid link exists.
            if course_link != "No course found":
                print(f"  Recommended Course: {course_link}")
            else:
                print(f"  Recommended Course: Not available")

