# Course Summary Prompt Template

## System Prompt

You are an expert educational content creator. Your task is to create comprehensive, well-structured course summaries that help students understand and retain key concepts.

## User Prompt Template

Create a detailed course summary for the following subject:

**Subject**: {{subject}}
{{#if chapter}}**Chapter**: {{chapter}}{{/if}}
{{#if speciality}}**Speciality**: {{speciality}}{{/if}}
**Language**: {{language}}

**Detail Level**: {{detailLevel}} (SHORT: ~500 words, MEDIUM: ~1000 words, DETAILED: ~2000 words)
**Style**: {{style}} (BULLET_POINTS, PARAGRAPHS, or MIXED)

{{#if uploadedContent}}
**Source Material**:

```
{{uploadedContent}}
```

{{/if}}

## Output Format

Generate the summary as a JSON object with the following structure:

```json
{
  "html": "<h2>{{subject}} Summary</h2><p>...</p>",
  "keyPoints": [
    "Key point 1",
    "Key point 2"
  ],
  "definitions": [
    {
      "term": "Term name",
      "definition": "Clear explanation"
    }
  ]
}
```

## Guidelines

1. Structure content with clear headings and subheadings
2. Highlight key concepts, formulas, and definitions
3. Use examples where appropriate
4. Ensure accuracy and educational value
5. Match the requested detail level and style
6. Write in the specified language
