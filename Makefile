.PHONY: help run-dev test

help:
	@echo "🚗 Car Price Prediction Platform"
	@echo "Available commands:"
	@echo "  run-dev   - Start development environment"
	@echo "  test      - Run tests"

run-dev:
	@echo "🛠️ Starting development environment..."
	docker-compose -f docker-compose.dev.yml up

test:
	@echo "🧪 Running tests..."
	python3 -m pytest tests/ -v