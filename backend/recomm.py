import pandas as pd
import numpy as np

# --- 1. Data Loading and Preprocessing ---
try:
    df = pd.read_csv("internship_data_massive_cleaned.csv",encoding='utf-8')
    df['location_lower'] = df['location'].str.lower().fillna('')
    df['sector_lower'] = df['sector'].str.lower().fillna('')
    df['education_lower'] = df['education_required'].str.lower().fillna('')
    df['skills_list'] = df['skills'].fillna('').str.lower().apply(lambda x: [s.strip() for s in x.split(',') if s.strip()])
    df = df.replace({np.nan: None})
except FileNotFoundError:
    print("FATAL ERROR: 'internship_data_massive_cleaned.csv' not found.")
    exit()

try:
    from course_list import nptel_courses
except ImportError:
    print("Warning: 'course_list.py' not found. Course recommendations will not have links.")
    nptel_courses = {}

# --- 2. Internship Recommendation Function ---
def recommend_internships_final(user_skills, user_location, user_education, user_interest, relocation_preference):
    # This is the full, optimized logic from your uploaded recomm.py file
    user_skills_clean = [s.strip().lower() for s in user_skills]
    user_location_lower = user_location.lower()
    user_education_lower = user_education.lower()
    user_interest_lower = user_interest.lower()
    relocation_pref_lower = relocation_preference.lower()

    filtered_df = df.copy()
    if relocation_pref_lower == "strictly wfh":
        filtered_df = filtered_df[filtered_df['location_lower'] == "work from home"]
    elif relocation_pref_lower == "not willing to relocate":
        filtered_df = filtered_df[
            (filtered_df['location_lower'] == "work from home") |
            (filtered_df['location_lower'].str.contains(user_location_lower))
        ]

    if not user_skills_clean:
        return []

    def has_matching_skill(row_skills):
        return bool(set(user_skills_clean) & set(row_skills))
    filtered_df = filtered_df[filtered_df['skills_list'].apply(has_matching_skill)]

    def calculate_score(row):
        score = 0
        matching_skills = set(user_skills_clean) & set(row['skills_list'])
        score += 20 * len(matching_skills)
        if row['sector_lower'] == user_interest_lower:
            score += 10
        if user_location_lower == row['location_lower']:
            score += 5
        if row['location_lower'] == 'work from home':
            score += 5
        if user_education_lower in row['education_lower']:
            score += 10
        elif row['education_lower'] == 'any degree':
            score += 5
        return score

    if filtered_df.empty:
        return []
        
    filtered_df['score'] = filtered_df.apply(calculate_score, axis=1)
    top_recs = filtered_df.nlargest(3, 'score')
    return top_recs.to_dict(orient='records')


# --- 3. NEW: Skill Suggestion Function ---
def suggest_skills_final(user_skills, user_location, user_interest):
    user_interest_lower = user_interest.lower()
    
    target_df = df[df['sector_lower'] == user_interest_lower]

    # 👇 THIS IS THE FIX 👇
    if target_df.empty:
        # Instead of an object, return a user-friendly message INSIDE an array
        return [{
            "skill": "More Information Needed", 
            "relevance": f"We couldn't find enough data for the '{user_interest.title()}' sector to provide a skill plan. Try selecting a broader sector.", 
            "resources": []
        }]

    all_required_skills = set()
    target_df['skills_list'].apply(lambda skills: all_required_skills.update(skills))

    user_skills_lower = {s.strip().lower() for s in user_skills if s}
    skills_to_learn = all_required_skills - user_skills_lower
    skills_to_learn = {s for s in skills_to_learn if s}

    if not skills_to_learn:
         return [{"skill": "Great Fit!", "relevance": "Your skills are highly aligned with your chosen field.", "resources": []}]

    response_data = []
    for skill in list(skills_to_learn)[:5]:
        course_link = nptel_courses.get(skill.title(), "No specific course found")
        response_data.append({
            "skill": skill.title(),
            "relevance": f"This skill is frequently required for {user_interest.title()} roles.",
            "resources": [{"name": "NPTEL Course", "url": course_link}]
        })
    return response_data