import os

html_path = r"c:\Users\VIVIN RAKUL\Downloads\FYP_mobileprototype--main\FYP_mobileprototype--main\frontend\assets\avatar_view.html"
ts_path = r"c:\Users\VIVIN RAKUL\Downloads\FYP_mobileprototype--main\FYP_mobileprototype--main\frontend\assets\avatar_view_html.ts"

with open(html_path, "r", encoding="utf-8") as f:
    content = f.read()

# Escape backticks and ${}
content = content.replace("`", "\\`").replace("${", "\\${")

ts_content = f"export const AVATAR_HTML = `{content}`;\n"

with open(ts_path, "w", encoding="utf-8") as f:
    f.write(ts_content)
    
print("Successfully generated avatar_view_html.ts")
