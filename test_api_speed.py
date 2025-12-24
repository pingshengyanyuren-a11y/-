
import requests
import time
import json

url = 'http://localhost:3000/api/v1/agent/trip-planning'
payload = {
    "days": 2,
    "budget": 2000,
    "interests": ["history", "food"],
    "special_needs": "",
    "random_seed": "testing123"
}

print(f"Sending request to {url}...")
start_time = time.time()

try:
    response = requests.post(url, json=payload, timeout=300)
    end_time = time.time()
    duration = end_time - start_time
    
    print(f"Status Code: {response.status_code}")
    print(f"Time Taken: {duration:.2f} seconds")
    
    if response.status_code == 200:
        data = response.json()
        print("Response Data Success!")
        # Print a snippet to verify structure
        print(json.dumps(data, indent=2, ensure_ascii=False)[:500] + "...")
    else:
        print("Error Response:")
        print(response.text)

except Exception as e:
    print(f"Request failed: {e}")
