import requests
import os

target_dir = "/home/ubuntu/contractor_website/nextjs_space/public/images/"

# Generated images mapping
generated_images = {
    "hero-contractor-at-work.jpg": "https://cdn.abacus.ai/images/7b379065-c133-40e5-9053-5f37871d0368.png",
    "service-bathroom-renovation.jpg": "https://cdn.abacus.ai/images/638683ab-c436-4367-908a-35ea7fa64c62.png",
    "service-carpentry-deck.jpg": "https://cdn.abacus.ai/images/7f8e0de3-0461-4343-8d44-e2bbd0f40ac8.png",
    "portfolio-bathroom-finished.jpg": "https://cdn.abacus.ai/images/5f901419-72ba-4417-91ca-7ad34b59b4ee.png",
    "portfolio-deck-patio.jpg": "https://cdn.abacus.ai/images/786d9c45-8ece-4da6-96c4-c43e31725af1.png",
    "portfolio-interior-renovation.jpg": "https://cdn.abacus.ai/images/64312ab0-2deb-4942-aa13-7caee8b49d9b.png"
}

print("Downloading AI-generated images...\n")
for filename, url in generated_images.items():
    filepath = os.path.join(target_dir, filename)
    try:
        response = requests.get(url, timeout=30)
        response.raise_for_status()
        with open(filepath, 'wb') as f:
            f.write(response.content)
        print(f"✓ Downloaded: {filename}")
    except Exception as e:
        print(f"✗ Failed {filename}: {str(e)}")

print("\nAll generated images downloaded!")
