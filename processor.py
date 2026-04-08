import sys
import json
import random
import time

def generate_big_data_stats():
    # Simulate some "Big Data" metrics
    return {
        "volume": {
            "total_petabytes": round(random.uniform(10, 100), 2),
            "growth_rate": round(random.uniform(0.1, 0.5), 2)
        },
        "velocity": {
            "events_per_second": random.randint(10000, 1000000),
            "latency_ms": round(random.uniform(1, 50), 2)
        },
        "variety": {
            "structured": random.randint(10, 30),
            "unstructured": random.randint(50, 80),
            "semi_structured": random.randint(5, 15)
        },
        "veracity": {
            "data_quality_score": round(random.uniform(0.8, 0.99), 2),
            "noise_ratio": round(random.uniform(0.01, 0.1), 2)
        },
        "timestamp": time.time()
    }

if __name__ == "__main__":
    # This script can be called from the Node.js backend
    stats = generate_big_data_stats()
    print(json.dumps(stats))
