import requests
import os
from PIL import Image
from io import BytesIO
import json

# Target directory
target_dir = "/home/ubuntu/contractor_website/nextjs_space/public/images/"
os.makedirs(target_dir, exist_ok=True)

# Image mapping with URLs and target aspect ratios
images = {
    # Hero Image (16:9)
    "hero-contractor-at-work.jpg": {
        "url": "https://images.squarespace-cdn.com/content/v1/5ea9cce7f2490e11ff607f3c/5e94859b-9638-40b9-bf17-a2c8239539ea/KarmanBG+020+%28edited%29.png",
        "target_ratio": 16/9,
        "dimensions": (2500, 1497)
    },
    
    # Service Images (4:3)
    "service-kitchen-remodeling.jpg": {
        "url": "http://bcentinc.com/wp-content/uploads/2025/06/Contractors-for-Kitchen-Renovations.jpg",
        "target_ratio": 4/3,
        "dimensions": (680, 513)
    },
    "service-bathroom-renovation.jpg": {
        "url": "https://metrobathandtile.com/wp-content/uploads/contemporary-bathroom-elements.jpg",
        "target_ratio": 4/3,
        "dimensions": (900, 600)
    },
    "service-plumbing.jpg": {
        "url": "https://www.hermanallenplumbing.com/app/uploads/2025/06/Plumbing-27616800-808x606-1.jpg",
        "target_ratio": 4/3,
        "dimensions": (808, 606)
    },
    "service-electrical.jpg": {
        "url": "https://douglaselectric.us/wp-content/uploads/2025/09/B07A8871-1200x900.jpg",
        "target_ratio": 4/3,
        "dimensions": (1200, 900)
    },
    "service-carpentry-deck.jpg": {
        "url": "https://lecoinc.com/wp-content/uploads/2023/05/man-electrical-technician-working-switchboard-with-fuses.jpg",
        "target_ratio": 4/3,
        "dimensions": (1500, 1000)
    },
    "service-painting.jpg": {
        "url": "https://cdn.treehouseinternetgroup.com/core/images/painters/interior/interior-painter-work-lg.jpg",
        "target_ratio": 4/3,
        "dimensions": (700, 525)
    },
    
    # Portfolio Images (16:9)
    "portfolio-kitchen-completed.jpg": {
        "url": "https://d6y5eqdcxq8w3.cloudfront.net/assets/blog/blog_appliances/spencers-modern-kitchen-header.jpg",
        "target_ratio": 16/9,
        "dimensions": (4000, 2250)
    },
    "portfolio-bathroom-finished.jpg": {
        "url": "https://www.avintagesplendor.com/wp-content/uploads/2020/02/AnnetteVartanian_012420204901-1440x960.jpg",
        "target_ratio": 16/9,
        "dimensions": (1440, 960)
    },
    "portfolio-deck-patio.jpg": {
        "url": "https://sola-images.s3.us-west-2.amazonaws.com/wp-content/uploads/2024/08/13121813/Outdoor-Living-Best-After-Photo-1.jpg",
        "target_ratio": 16/9,
        "dimensions": (1200, 800)
    },
    "portfolio-interior-renovation.jpg": {
        "url": "https://media-production.lp-cdn.com/cdn-cgi/image/format=auto,quality=85,fit=scale-down,width=1920/https://media-production.lp-cdn.com/media/qgrez097sjxtaenkm1j7",
        "target_ratio": 16/9,
        "dimensions": (1920, 1155)
    },
    
    # Team Headshots (1:1)
    "team-male-contractor.jpg": {
        "url": "https://img.freepik.com/free-photo/front-view-man-with-helmet-crossed-arms_23-2148269265.jpg?semt=ais_hybrid&w=740&q=80",
        "target_ratio": 1/1,
        "dimensions": (740, 740)
    },
    "team-female-contractor.jpg": {
        "url": "https://www.nibbi.com/wp-content/uploads/2024/04/Tonya_Johnson.jpg",
        "target_ratio": 1/1,
        "dimensions": (2002, 2002)
    },
    "team-project-manager.jpg": {
        "url": "https://img.freepik.com/premium-photo/portrait-office-businessman-startup-with-confidence-casual-fashion-small-business-creative-professional-art-director-entrepreneur-desk-with-pride-project-management-smile_590464-279850.jpg",
        "target_ratio": 1/1,
        "dimensions": (626, 626)
    },
    
    # About Page (16:9)
    "about-team-collaboration.jpg": {
        "url": "https://i.ytimg.com/vi/r-LDFHM3VnQ/maxresdefault.jpg",
        "target_ratio": 16/9,
        "dimensions": (1280, 720)
    }
}

def check_aspect_ratio(width, height, target_ratio, tolerance=0.05):
    """Check if aspect ratio is within tolerance"""
    actual_ratio = width / height
    return abs(actual_ratio - target_ratio) / target_ratio <= tolerance

def download_image(url, filepath, target_ratio):
    """Download image and verify aspect ratio"""
    try:
        headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        }
        response = requests.get(url, headers=headers, timeout=30)
        response.raise_for_status()
        
        # Open image to check dimensions
        img = Image.open(BytesIO(response.content))
        width, height = img.size
        
        # Check aspect ratio
        if check_aspect_ratio(width, height, target_ratio):
            # Save image
            img.save(filepath)
            return True, width, height, "OK"
        else:
            actual_ratio = width / height
            return False, width, height, f"Ratio mismatch: {actual_ratio:.2f} vs {target_ratio:.2f}"
    except Exception as e:
        return False, 0, 0, f"Error: {str(e)}"

# Download all images
results = {}
missing = []

print("Downloading images...\n")
for filename, data in images.items():
    filepath = os.path.join(target_dir, filename)
    url = data["url"]
    target_ratio = data["target_ratio"]
    
    print(f"Downloading: {filename}")
    success, width, height, message = download_image(url, filepath, target_ratio)
    
    results[filename] = {
        "success": success,
        "width": width,
        "height": height,
        "message": message,
        "url": url
    }
    
    if success:
        print(f"  ✓ Success: {width}x{height} - {message}")
    else:
        print(f"  ✗ Failed: {message}")
        missing.append(filename)
    print()

# Summary
print("\n" + "="*60)
print("DOWNLOAD SUMMARY")
print("="*60)
print(f"Total images: {len(images)}")
print(f"Successfully downloaded: {sum(1 for r in results.values() if r['success'])}")
print(f"Failed/Missing: {len(missing)}")

if missing:
    print("\nMissing images that need to be generated:")
    for filename in missing:
        print(f"  - {filename}")

# Save results to JSON
with open("/home/ubuntu/download_results.json", "w") as f:
    json.dump(results, f, indent=2)

print("\nResults saved to: /home/ubuntu/download_results.json")
