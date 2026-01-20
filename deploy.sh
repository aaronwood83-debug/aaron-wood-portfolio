#!/bin/bash

# AI Opportunity Discovery System - Quick Deploy Script
# Usage: ./deploy.sh [option]

set -e

echo "============================================"
echo "AI Opportunity Discovery System - Deployment"
echo "============================================"
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Function to print colored output
print_green() {
    echo -e "${GREEN}✓ $1${NC}"
}

print_blue() {
    echo -e "${BLUE}→ $1${NC}"
}

print_red() {
    echo -e "${RED}✗ $1${NC}"
}

# Check Python installation
check_python() {
    print_blue "Checking Python installation..."
    if command -v python3 &> /dev/null; then
        PYTHON_CMD="python3"
        PYTHON_VERSION=$($PYTHON_CMD --version 2>&1 | awk '{print $2}')
        print_green "Python $PYTHON_VERSION found"
    elif command -v python &> /dev/null; then
        PYTHON_CMD="python"
        PYTHON_VERSION=$($PYTHON_CMD --version 2>&1 | awk '{print $2}')
        print_green "Python $PYTHON_VERSION found"
    else
        print_red "Python not found. Please install Python 3.8 or higher."
        exit 1
    fi
}

# Test the analyzer
test_analyzer() {
    print_blue "Testing analyzer with example data..."
    $PYTHON_CMD ai_opportunity_analyzer.py > /dev/null 2>&1
    if [ $? -eq 0 ]; then
        print_green "Analyzer test successful"
    else
        print_red "Analyzer test failed"
        exit 1
    fi
}

# Generate template
generate_template() {
    print_blue "Generating process template..."
    $PYTHON_CMD ai_opportunity_analyzer.py --template
    print_green "Template created: process_template.json"
}

# Run example analysis
run_example() {
    print_blue "Running example analysis..."
    $PYTHON_CMD ai_opportunity_analyzer.py
    print_green "Example analysis complete"
    echo ""
    echo "Output files:"
    echo "  - ai_opportunity_analysis.json"
}

# Run portfolio analysis
run_portfolio() {
    print_blue "Running portfolio analysis..."
    $PYTHON_CMD ai_opportunity_analyzer.py --input example_portfolio.json --output portfolio_results.json
    print_green "Portfolio analysis complete"
    echo ""
    echo "Output files:"
    echo "  - portfolio_results.json"
}

# Setup virtual environment
setup_venv() {
    print_blue "Setting up virtual environment..."
    $PYTHON_CMD -m venv venv

    if [ -f "venv/bin/activate" ]; then
        source venv/bin/activate
        print_green "Virtual environment created and activated"
    else
        source venv/Scripts/activate
        print_green "Virtual environment created and activated (Windows)"
    fi

    pip install -q --upgrade pip
    print_green "Pip upgraded"
}

# Create deployment directory
create_deployment() {
    DEPLOY_DIR="$HOME/ai-opportunity-analyzer"
    print_blue "Creating deployment directory: $DEPLOY_DIR"

    mkdir -p "$DEPLOY_DIR"
    cp ai_opportunity_analyzer.py "$DEPLOY_DIR/"
    cp process_template.json "$DEPLOY_DIR/"
    cp example_portfolio.json "$DEPLOY_DIR/"
    cp requirements.txt "$DEPLOY_DIR/"
    cp DEPLOYMENT_GUIDE.md "$DEPLOY_DIR/"

    print_green "Deployment directory created"
    echo ""
    echo "Files deployed to: $DEPLOY_DIR"
    echo ""
    echo "To use:"
    echo "  cd $DEPLOY_DIR"
    echo "  python ai_opportunity_analyzer.py --help"
}

# Show usage
show_usage() {
    echo "Usage: ./deploy.sh [option]"
    echo ""
    echo "Options:"
    echo "  test          - Test the analyzer with example data"
    echo "  template      - Generate a process template file"
    echo "  example       - Run example analysis"
    echo "  portfolio     - Run portfolio analysis with multiple processes"
    echo "  venv          - Set up virtual environment"
    echo "  deploy        - Create deployment directory in home folder"
    echo "  full          - Run full deployment (test, template, example)"
    echo "  help          - Show this help message"
    echo ""
    echo "If no option is provided, runs full deployment."
}

# Main deployment logic
case "${1:-full}" in
    test)
        check_python
        test_analyzer
        ;;
    template)
        check_python
        generate_template
        ;;
    example)
        check_python
        run_example
        ;;
    portfolio)
        check_python
        run_portfolio
        ;;
    venv)
        check_python
        setup_venv
        ;;
    deploy)
        check_python
        create_deployment
        ;;
    full)
        check_python
        test_analyzer
        generate_template
        run_example
        echo ""
        print_green "Deployment complete!"
        echo ""
        echo "Next steps:"
        echo "  1. Edit process_template.json with your data"
        echo "  2. Run: $PYTHON_CMD ai_opportunity_analyzer.py --input process_template.json"
        echo "  3. Review results in ai_opportunity_analysis.json"
        echo ""
        echo "For more options: $PYTHON_CMD ai_opportunity_analyzer.py --help"
        ;;
    help|--help|-h)
        show_usage
        ;;
    *)
        print_red "Unknown option: $1"
        echo ""
        show_usage
        exit 1
        ;;
esac

echo ""
echo "============================================"
