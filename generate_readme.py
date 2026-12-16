
from pathlib import Path
import json
import urllib.request

# Project folder
PROJECT_DIR = Path(__file__).parent

# Ollama model
MODEL = "qwen2.5-coder:3b"

# File types to include
INCLUDED_EXTENSIONS = {
    ".js", ".html", ".css", ".json",
    ".md", ".txt", ".py"
}

# Folders and files to ignore
IGNORED_DIRS = {
    ".git",
    "node_modules",
    ".venv",
    "venv",
    "__pycache__",
    "dist",
    ".vscode"
}

IGNORED_FILES = {
    "generate_readme.py",
    "README.md",
    "README.generated.md"
}



def collect_project_files():
    project_content = []

    priority_files = [
        "index.html",
        "package.json",
        "Js/script.js",
        "Js/game.js",
        "Js/player.js",
        "Js/obstacles.js",
        "Js/projectile.js",
        "Js/utils.js/collision.js",
    ]

    # Read important game files first
    for relative_path in priority_files:
        file_path = PROJECT_DIR / relative_path

        if file_path.is_file():
            content = file_path.read_text(encoding="utf-8")
            project_content.append(
                f"\n\n--- FILE: {relative_path} ---\n{content}"
            )
        else:
            print(f"Not found: {relative_path}")

    # Collect CSS files
    for file_path in (PROJECT_DIR / "Styles").rglob("*.css"):
        relative_path = file_path.relative_to(PROJECT_DIR)
        content = file_path.read_text(encoding="utf-8")

        project_content.append(
            f"\n\n--- FILE: {relative_path} ---\n{content}"
        )

    return "\n".join(project_content)



def generate_readme(project_content):
    prompt = f"""
You are a technical documentation assistant.

Your task is to create a README.md for my JavaScript
browser game called Junk Wars.

I want the README to follow the same structure,
formatting, and level of technical detail as the
following example from my previous project, Space Wars.

README STRUCTURE:

# Junk Wars 🗑️

# Description 📕

# Main Functionalities 🎮

# Backlog Functionalities ⌨️

# Technologies Used 💻

# States 🌍

# Project Structure

For Project Structure, explain the responsibility
of each JavaScript file and its important classes,
properties, and methods.

# Links

IMPORTANT INSTRUCTIONS:

- Use the example structure as inspiration, not its
  actual game description or functionality.
- Junk Wars is a different game. Do not describe it
  as Space Wars.
- Base all descriptions on the supplied Junk Wars
  source code.
- Explain the actual gameplay, player selection,
  obstacles, projectiles, scoring, lives, and game
  states where supported by the code.
- Identify the actual technologies being used.
- Do not claim that the project uses Canvas unless
  the source code confirms it.
- Do not invent completed features.
- Put unfinished or planned features under Backlog
  Functionalities only when supported by the project
  context.
- In Project Structure, describe what each file does
  rather than simply listing every property.
- Use concise bullet points, similar to the example.
- Use Markdown headings and appropriate emojis.
- Do not include an introduction or commentary.
- Return only the finished README in Markdown.


PROJECT FILES:
{project_content}
"""

    payload = {
        "model": MODEL,
        "prompt": prompt,
        "stream": False
    }

    data = json.dumps(payload).encode("utf-8")

    request = urllib.request.Request(
        "http://localhost:11434/api/generate",
        data=data,
        headers={"Content-Type": "application/json"}
    )

    with urllib.request.urlopen(request) as response:
        result = json.loads(response.read().decode("utf-8"))

    return result["response"]


if __name__ == "__main__":
    print("Reading project files...")

    project_content = collect_project_files()

    print("Sending project to Ollama...")

    readme = generate_readme(project_content)

    output_file = PROJECT_DIR / "README.generated.md"
    output_file.write_text(readme, encoding="utf-8")

    print(f"README generated: {output_file}")
