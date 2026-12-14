import json
import subprocess
import os

def run_json_scripts(json_file_path):
    """
    Reads a JSON file containing a list of scripts and executes their commands.
    """
    if not os.path.exists(json_file_path):
        print(f"Error: JSON file not found at {json_file_path}")
        return

    try:
        with open(json_file_path, 'r') as f:
            data = json.load(f)
            
        for script in data.get('scripts', []):
            name = script.get('name', 'Unnamed Script')
            command = script.get('command')
            if command:
                print(f"--- Running script: '{name}' ---")
                subprocess.run(command, shell=True, check=True)
            else:
                print(f"Warning: Script '{name}' has no command defined.")
    except json.JSONDecodeError:
        print(f"Error: Could not decode JSON from {json_file_path}. Please check its format.")
    except subprocess.CalledProcessError as e:
        print(f"Error executing command for script '{name}': {e}")
    except Exception as e:
        print(f"An unexpected error occurred: {e}")

# Specify the path to your JSON file
json_file_path = r'e:\George\runcode.json'
run_json_scripts(json_file_path)