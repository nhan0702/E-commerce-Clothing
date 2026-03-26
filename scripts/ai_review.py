import os
import google.generativeai as genai
from github import Github

def get_pr_diff(repo, pr_number):
    pr = repo.get_pull(pr_number)
    # Get the diff of the pull request
    # Using requests to get the raw diff url content might be needed if pygithub list_files isn't enough context,
    # but let's try to get file contents or patch.
    # A simpler approach for LLM is iterating changed files and their patch.
    
    diff_content = ""
    for file in pr.get_files():
        diff_content += f"File: {file.filename}\n"
        if file.patch:
            diff_content += f"{file.patch}\n\n"
    
    return diff_content, pr

def analyze_code_with_gemini(diff_content):
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        raise ValueError("GEMINI_API_KEY not found in environment variables")
    
    genai.configure(api_key=api_key)
    model = genai.GenerativeModel('gemini-2.5-flash')
    
    prompt = f"""
    You are an expert code reviewer. Please review the following code changes from a GitHub Pull Request.
    
    Focus on:
    1. Potential bugs and logic errors.
    2. Security vulnerabilities.
    3. Code style and best practices (clean code).
    4. Performance improvements.
    
    Provide your review in a clear, structured Markdown format.
    If the changes look good, please say so.
    
    Code Changes (Diff):
    {diff_content}
    """
    
    response = model.generate_content(prompt)
    return response.text

def main():
    github_token = os.getenv("GITHUB_TOKEN")
    repo_name = os.getenv("GITHUB_REPOSITORY")
    pr_number = int(os.getenv("PR_NUMBER")) # Passed from workflow
    
    if not github_token or not repo_name or not pr_number:
        print("Missing environment variables: GITHUB_TOKEN, GITHUB_REPOSITORY, or PR_NUMBER")
        return

    g = Github(github_token)
    repo = g.get_repo(repo_name)
    
    print(f"Fetching PR #{pr_number} from {repo_name}...")
    diff_content, pr = get_pr_diff(repo, pr_number)
    
    if not diff_content:
        print("No changes found in this PR.")
        return

    print("Sending changes to Gemini for review...")
    try:
        review_comment = analyze_code_with_gemini(diff_content)
        
        print("Posting review comment to PR...")
        pr.create_issue_comment(review_comment)
        print("Review posted successfully!")
        
    except Exception as e:
        print(f"Error during AI review: {e}")

if __name__ == "__main__":
    main()
