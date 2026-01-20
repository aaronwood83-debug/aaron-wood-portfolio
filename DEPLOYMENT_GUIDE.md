# AI Opportunity Discovery System - Deployment Guide

## Overview

The AI Opportunity Discovery System is a comprehensive Python-based analyzer that evaluates business processes for AI automation opportunities. It calculates opportunity scores, assesses readiness, computes ROI, and generates prioritized recommendations.

## Files Included

```
aaron-wood-portfolio/
├── ai_opportunity_analyzer.py    # Main analyzer script
├── process_template.json         # Template for input data
├── ai_opportunity_analysis.json  # Example output
├── requirements.txt              # Python dependencies
└── DEPLOYMENT_GUIDE.md          # This file
```

## Prerequisites

- **Python**: 3.8 or higher
- **OS**: Linux, macOS, or Windows
- **Dependencies**: None (uses only Python standard library)

## Quick Start

### 1. Verify Python Installation

```bash
python --version
# or
python3 --version
```

Ensure you have Python 3.8+

### 2. Generate Template

```bash
python ai_opportunity_analyzer.py --template
```

This creates `process_template.json` with all required fields.

### 3. Edit Template with Your Data

Open `process_template.json` and modify the fields with your actual process data.

### 4. Run Analysis

```bash
# Analyze your data
python ai_opportunity_analyzer.py --input process_template.json

# Specify custom output file
python ai_opportunity_analyzer.py --input process_template.json --output my_results.json

# Run with example data (no input required)
python ai_opportunity_analyzer.py
```

## Deployment Options

### Option 1: Standalone CLI Tool (Recommended)

**Best for**: Command-line usage, automation scripts, data analysis workflows

```bash
# 1. Clone or download the repository
cd /path/to/deployment

# 2. Copy the analyzer
cp ai_opportunity_analyzer.py /usr/local/bin/ai_analyzer
# or for user-only installation
cp ai_opportunity_analyzer.py ~/bin/ai_analyzer

# 3. Make it executable (Linux/macOS)
chmod +x /usr/local/bin/ai_analyzer

# 4. Run from anywhere
ai_analyzer --input my_data.json
```

### Option 2: Virtual Environment Deployment

**Best for**: Isolated environment, team collaboration, development

```bash
# 1. Create project directory
mkdir -p ~/ai-opportunity-analyzer
cd ~/ai-opportunity-analyzer

# 2. Copy files
cp ai_opportunity_analyzer.py .
cp process_template.json .
cp requirements.txt .

# 3. Create virtual environment
python -m venv venv

# 4. Activate virtual environment
# On Linux/macOS:
source venv/bin/activate
# On Windows:
venv\Scripts\activate

# 5. Install dependencies (if any added later)
pip install -r requirements.txt

# 6. Run analyzer
python ai_opportunity_analyzer.py --help
```

### Option 3: Docker Deployment

**Best for**: Production environments, cloud deployment, containerized workflows

Create a `Dockerfile`:

```dockerfile
FROM python:3.11-slim

WORKDIR /app

COPY ai_opportunity_analyzer.py .
COPY process_template.json .
COPY requirements.txt .

RUN pip install --no-cache-dir -r requirements.txt

ENTRYPOINT ["python", "ai_opportunity_analyzer.py"]
```

Build and run:

```bash
# Build image
docker build -t ai-opportunity-analyzer .

# Run with example
docker run ai-opportunity-analyzer

# Run with custom data (mount volume)
docker run -v $(pwd)/data:/data ai-opportunity-analyzer --input /data/my_process.json --output /data/results.json

# Generate template
docker run -v $(pwd):/data ai-opportunity-analyzer --template
```

### Option 4: Cloud Deployment (AWS Lambda, Google Cloud Functions)

**Best for**: Serverless execution, API endpoints, scalable processing

#### AWS Lambda Setup

1. Create deployment package:

```bash
mkdir lambda_deployment
cp ai_opportunity_analyzer.py lambda_deployment/
cd lambda_deployment
zip -r ../ai_analyzer.zip .
```

2. Create Lambda handler wrapper (`lambda_function.py`):

```python
import json
from ai_opportunity_analyzer import AIOpportunityAnalyzer, ProcessInput, load_process_from_json

def lambda_handler(event, context):
    """AWS Lambda handler for AI Opportunity Analyzer"""
    try:
        # Parse input from API Gateway or direct invocation
        if 'body' in event:
            data = json.loads(event['body'])
        else:
            data = event

        # Load process data
        process = load_process_from_json(data)

        # Analyze
        analyzer = AIOpportunityAnalyzer()
        result = analyzer.analyze_process(process)

        # Return response
        return {
            'statusCode': 200,
            'body': json.dumps({
                'process_name': result.process_name,
                'opportunity_score': result.opportunity_score.total_score,
                'priority_tier': result.priority_tier,
                'roi_percentage': result.roi_analysis.roi_percentage,
                'recommended_action': result.recommended_action
            })
        }
    except Exception as e:
        return {
            'statusCode': 400,
            'body': json.dumps({'error': str(e)})
        }
```

3. Deploy to AWS Lambda:

```bash
# Add handler to zip
zip -r ai_analyzer.zip lambda_function.py

# Upload to AWS Lambda via CLI
aws lambda create-function \
    --function-name ai-opportunity-analyzer \
    --runtime python3.11 \
    --role arn:aws:iam::YOUR_ACCOUNT:role/lambda-execution-role \
    --handler lambda_function.lambda_handler \
    --zip-file fileb://ai_analyzer.zip \
    --timeout 30
```

### Option 5: Web API Deployment (Flask)

**Best for**: Web applications, REST API, dashboard integration

Create `api.py`:

```python
from flask import Flask, request, jsonify
from ai_opportunity_analyzer import AIOpportunityAnalyzer, load_process_from_json
import json

app = Flask(__name__)

@app.route('/analyze', methods=['POST'])
def analyze():
    """Analyze a single process"""
    try:
        data = request.get_json()
        process = load_process_from_json(data)

        analyzer = AIOpportunityAnalyzer()
        result = analyzer.analyze_process(process)

        return jsonify({
            'success': True,
            'process_name': result.process_name,
            'opportunity_score': result.opportunity_score.__dict__,
            'readiness_score': result.readiness_score.__dict__,
            'roi_analysis': result.roi_analysis.__dict__,
            'priority_score': result.priority_score,
            'priority_tier': result.priority_tier,
            'recommended_action': result.recommended_action,
            'timeline': result.timeline,
            'key_risks': result.key_risks,
            'next_steps': result.next_steps
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 400

@app.route('/template', methods=['GET'])
def template():
    """Get process template"""
    with open('process_template.json', 'r') as f:
        return jsonify(json.load(f))

@app.route('/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({'status': 'healthy'})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
```

Deploy:

```bash
# Install dependencies
pip install flask gunicorn

# Run development server
python api.py

# Production with Gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 api:app

# Test endpoint
curl -X POST http://localhost:5000/analyze \
  -H "Content-Type: application/json" \
  -d @process_template.json
```

## Usage Examples

### Command Line

```bash
# Generate template
python ai_opportunity_analyzer.py --template

# Analyze single process
python ai_opportunity_analyzer.py --input invoice_process.json

# Analyze multiple processes
python ai_opportunity_analyzer.py --input portfolio.json --output portfolio_results.json

# View help
python ai_opportunity_analyzer.py --help
```

### Batch Processing

Create a bash script (`analyze_all.sh`):

```bash
#!/bin/bash

# Analyze all JSON files in a directory
for file in ./processes/*.json; do
    echo "Analyzing: $file"
    python ai_opportunity_analyzer.py --input "$file" --output "results/$(basename $file .json)_results.json"
done

echo "Batch analysis complete!"
```

### Automation with Cron

```bash
# Edit crontab
crontab -e

# Add weekly analysis (every Monday at 9 AM)
0 9 * * 1 cd /path/to/analyzer && python ai_opportunity_analyzer.py --input weekly_data.json --output weekly_results.json
```

## Input Data Format

### Single Process

```json
{
  "process_name": "Invoice Processing",
  "department": "Finance",
  "annual_volume": 5000,
  "avg_time_per_instance": 0.5,
  ...
}
```

### Multiple Processes (Array)

```json
[
  {
    "process_name": "Invoice Processing",
    ...
  },
  {
    "process_name": "Contract Review",
    ...
  }
]
```

### Multiple Processes (Object)

```json
{
  "processes": [
    {
      "process_name": "Invoice Processing",
      ...
    },
    {
      "process_name": "Contract Review",
      ...
    }
  ]
}
```

## Output Format

The analyzer generates a JSON file with:

```json
{
  "summary": {
    "analysis_date": "2026-01-16T02:18:16.264858",
    "total_opportunities": 1,
    "total_current_cost": 455000,
    "total_expected_benefit": 209000.0,
    "portfolio_roi_percentage": 209.0,
    ...
  },
  "opportunities": [
    {
      "process_name": "Contract Review Process",
      "opportunity_score": {...},
      "readiness_score": {...},
      "roi_analysis": {...},
      "priority_tier": "Q1 - Quick Win",
      "recommended_action": "Immediate implementation recommended",
      ...
    }
  ]
}
```

## Field Definitions

### Volume Metrics
- `annual_volume`: Number of times process runs per year
- `avg_time_per_instance`: Average hours per execution
- `num_people`: Number of people involved

### Quality Metrics
- `error_rate`: Decimal (0.15 = 15%)
- `consistency_level`: "high", "medium", or "low"

### Data Characteristics
- `data_format`: "structured", "semi-structured", or "unstructured"
- `data_location`: "single", "multiple", or "scattered"
- `data_quality`: "clean", "moderate", or "poor"
- `data_access`: "easy", "moderate", or "difficult"

### Decision Complexity
- `decision_type`: "rules", "patterns", or "judgment"
- Boolean flags for complexity factors

### Costs (Annual)
- `annual_labor_cost`: Direct labor costs
- `annual_tool_cost`: Software/tool costs
- `annual_error_cost`: Cost of errors/rework
- `annual_delay_cost`: Cost of delays
- `annual_opportunity_cost`: Lost opportunities
- `annual_hidden_cost`: Other hidden costs

### Readiness (Boolean)
- Technical: data digitization, ownership, APIs, samples, metrics
- Organizational: sponsorship, openness, capacity, culture, resources

### Strategic Alignment (Boolean)
- Priority alignment, visibility, impact, advantage, showcase potential

## Troubleshooting

### Issue: "No module named 'ai_opportunity_analyzer'"

**Solution**: Ensure you're in the correct directory or use absolute paths.

```bash
cd /path/to/ai-opportunity-analyzer
python ai_opportunity_analyzer.py --input data.json
```

### Issue: "Invalid JSON in input file"

**Solution**: Validate your JSON file:

```bash
python -m json.tool < your_file.json
```

### Issue: "Missing required field"

**Solution**: Generate a fresh template and ensure all 39 fields are present:

```bash
python ai_opportunity_analyzer.py --template
```

### Issue: Permission denied (Linux/macOS)

**Solution**: Make the script executable:

```bash
chmod +x ai_opportunity_analyzer.py
```

## Best Practices

1. **Data Quality**: Ensure accurate input data for reliable results
2. **Version Control**: Track changes to input data and results
3. **Backup**: Keep copies of analysis results for historical comparison
4. **Documentation**: Document assumptions and data sources
5. **Review**: Have stakeholders review and validate findings

## Security Considerations

1. **Data Privacy**: Ensure sensitive business data is protected
2. **Access Control**: Restrict access to analysis results
3. **Encryption**: Use encrypted storage for sensitive data
4. **Audit Trail**: Log all analysis runs and data access

## Performance

- **Single Process**: ~50ms
- **10 Processes**: ~500ms
- **100 Processes**: ~5 seconds

## Support and Maintenance

For issues or questions:
1. Check this deployment guide
2. Review the script's inline documentation
3. Examine example files
4. Contact the development team

## Version History

- **v1.0.0** - Initial release with basic analysis
- **v1.1.0** - Added command-line argument support
- **v1.2.0** - Added portfolio analysis and template generation

## License

[Your license information here]

## Contributors

[Your team/contributor information here]
