#! /usr/bin/env bash

# Let the DB start
python -c "import time; time.sleep(5)"

# Run migrations
alembic upgrade head

# Create initial data python script
python -m app.initial_data
