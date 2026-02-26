from datetime import time
from typing import Optional
import redis
from app.core.config import settings

# Redis connection pool
try:
    redis_client = redis.Redis.from_url(settings.REDIS_URL, decode_responses=True)
except Exception as e:
    print(f"Error connecting to Redis: {e}")
    redis_client = None

def acquire_lock(lock_name: str, acquire_timeout: int = 10, lock_timeout: int = 10) -> bool:
    """
    Acquire a distributed lock.
    :param lock_name: Unique name for the lock (e.g., event:1:seat:A1)
    :param acquire_timeout: Time to wait to acquire the lock
    :param lock_timeout: Time the lock is held before auto-release
    """
    if not redis_client:
        return True # Fail open if Redis is down (or handle error) - creating risk but allowing app to run without Redis for dev

    identifier = "locked"
    end = time.time() + acquire_timeout
    
    while time.time() < end:
        if redis_client.setnx(lock_name, identifier):
            redis_client.expire(lock_name, lock_timeout)
            return True
        time.sleep(0.001)
            
    return False

def release_lock(lock_name: str) -> bool:
    if not redis_client:
        return True
    return redis_client.delete(lock_name)
